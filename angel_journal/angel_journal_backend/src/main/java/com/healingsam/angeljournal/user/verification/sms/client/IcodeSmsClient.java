package com.healingsam.angeljournal.user.verification.sms.client;

import com.healingsam.angeljournal.common.utils.StringProcessingUtils;
import com.healingsam.angeljournal.user.config.IcodeSmsConfig;
import com.healingsam.angeljournal.user.exception.CommonException;
import com.healingsam.angeljournal.user.exception.enums.ExceptionCode;
import lombok.Getter;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;

import java.io.DataInputStream;
import java.io.DataOutputStream;
import java.io.IOException;
import java.net.InetSocketAddress;
import java.net.Socket;
import java.net.SocketTimeoutException;

/**
 * icodekorea SMS Socket 통신 클라이언트
 *
 * <p>아이코드 소켓은 요청-응답 후 연결이 끊기는 경우가 많아, 소켓 풀 재사용 시
 * 상대가 이미 FIN을 보낸 연결을 풀에 되돌리면 FIN_WAIT2·죽은 소켓 재사용 문제가 난다.
 * 발송 1회마다 연결을 새로 열고 끝나면 닫는다.</p>
 *
 * 통신 규격 (아이코드 소켓 발송 규격 v3.2.2):
 * - 메시지 타입: "06" (고정)
 * - 메시지 길이: 4자리 숫자 (JSON 바이트 길이)
 * - 콘텐츠: JSON 형식
 * - 응답: "02" + 자리수 + 결과코드(2자) + 수신번호(12자) + msgid(10자)
 */
@Slf4j
@Component
@RequiredArgsConstructor
public class IcodeSmsClient {

    private final IcodeSmsConfig icodeSmsConfig;

    /**
     * SMS 게이트웨이 TCP 연결 (연결 단계에도 타임아웃 적용)
     */
    private Socket openSocket() throws IOException {
        Socket socket = new Socket();
        int timeoutMs = icodeSmsConfig.getSocketTimeout();
        socket.connect(
            new InetSocketAddress(icodeSmsConfig.getSocketHost(), icodeSmsConfig.getSocketPort()),
            timeoutMs
        );
        socket.setSoTimeout(timeoutMs);
        log.debug("SMS socket connected to {}:{}", icodeSmsConfig.getSocketHost(), icodeSmsConfig.getSocketPort());
        return socket;
    }

    /**
     * 사용 종료 후 소켓 닫기
     */
    private void closeQuietly(Socket socket) {
        if (socket == null || socket.isClosed()) {
            return;
        }
        try {
            socket.close();
        } catch (IOException e) {
            log.debug("SMS socket close IOException: {}", e.getMessage());
        }
    }

    /**
     * SMS 메시지 발송
     */
    public SmsResponse sendSms(String phoneNumber, String message, String title, String sendDateTime) {
        Socket socket = null;
        try {
            socket = openSocket();

            DataOutputStream out = new DataOutputStream(socket.getOutputStream());
            DataInputStream in = new DataInputStream(socket.getInputStream());

            String jsonMessage = buildJsonMessage(phoneNumber, message, title, sendDateTime);
            log.debug("JSON message constructed - length: {}", jsonMessage.length());

            sendSocketMessage(out, jsonMessage);

            SmsResponse response = receiveSocketResponse(in);

            log.info("SMS sent successfully - phoneNumber: {}, resultCode: {}",
                phoneNumber, response.getResultCode());

            return response;

        } catch (SocketTimeoutException e) {
            log.error("Socket timeout while sending SMS to {}", phoneNumber, e);
            throw new CommonException(ExceptionCode.SMS_VERIFICATION_SEND_SMS_FAILED);
        } catch (CommonException e) {
            throw e;
        } catch (Exception e) {
            log.error("Error sending SMS to {}: {}", phoneNumber, e.getMessage(), e);
            throw new CommonException(ExceptionCode.SMS_VERIFICATION_SEND_SMS_FAILED);
        } finally {
            closeQuietly(socket);
        }
    }

    private String buildJsonMessage(String phoneNumber, String message, String title, String sendDateTime) {
        String cleanMessage = message.replaceAll("\r\n", "\n");
        cleanMessage = subString(cleanMessage, 0, 2000);

        String cleanTitle = "";
        if (byteLength(cleanMessage) > 90) {
            cleanTitle = title != null ? title.replaceAll("\r\n", " ") : "";
            cleanTitle = subString(cleanTitle, 0, 30);
        }

        String unicodeMsg = StringProcessingUtils.toUnicodeString(cleanMessage);
        String unicodeTitle = StringProcessingUtils.toUnicodeString(cleanTitle);

        StringBuilder json = new StringBuilder();
        json.append("{")
            .append("\"key\":\"").append(icodeSmsConfig.getToken()).append("\",")
            .append("\"tel\":\"").append(phoneNumber).append("\",")
            .append("\"cb\":\"").append(icodeSmsConfig.getSender()).append("\",");

        String dateStr = sendDateTime != null ? sendDateTime : "";
        json.append("\"date\":\"").append(dateStr).append("\",");

        json.append("\"msg\":\"").append(unicodeMsg).append("\",")
            .append("\"title\":\"").append(unicodeTitle).append("\"")
            .append("}");

        return json.toString();
    }

    private void sendSocketMessage(DataOutputStream out, String jsonMessage) throws Exception {
        int jsonLength = byteLength(jsonMessage);
        out.writeBytes("06");
        String lengthStr = String.format("%04d", jsonLength);
        out.writeBytes(lengthStr);
        out.writeBytes(jsonMessage);
        out.flush();
        log.debug("Socket message sent - msgType: 06, msgLen: {}", lengthStr);
    }

    /**
     * 응답 1프레임만 읽는다. 규격이 "02"가 아니면 본문까지 소비한 뒤 실패 처리한다.
     * (기존 do-while은 "02"가 아닐 때 루프를 빠져나오지 못해 타임아웃까지 반복할 수 있었음)
     */
    private SmsResponse receiveSocketResponse(DataInputStream in) throws Exception {
        SmsResponse response = new SmsResponse();

        byte[] msgTypeBuffer = new byte[2];
        for (int i = 0; i < 2; i++) {
            msgTypeBuffer[i] = in.readByte();
        }
        String msgType = new String(msgTypeBuffer);

        byte[] lenBuffer = new byte[4];
        for (int i = 0; i < 4; i++) {
            lenBuffer[i] = in.readByte();
        }
        String lenStr = new String(lenBuffer).trim();

        int contentLength;
        try {
            contentLength = Integer.parseInt(lenStr);
        } catch (NumberFormatException e) {
            log.error("SMS 응답 길이 필드 파싱 실패: [{}]", lenStr, e);
            response.setSuccess(false);
            response.setErrorMessage("Invalid response format");
            return response;
        }

        final int maxFrame = 65536;
        if (contentLength < 0 || contentLength > maxFrame) {
            log.error("SMS 응답 본문 길이 비정상: {}", contentLength);
            response.setSuccess(false);
            response.setErrorMessage("Invalid response format");
            return response;
        }

        byte[] contentBuffer = new byte[contentLength];
        for (int i = 0; i < contentLength; i++) {
            contentBuffer[i] = in.readByte();
        }
        String content = new String(contentBuffer);

        if (!"02".equals(msgType)) {
            log.warn("SMS 응답 규격 코드가 02가 아님: {}, 본문(앞 200자): {}",
                msgType,
                content.length() > 200 ? content.substring(0, 200) + "..." : content);
            response.setSuccess(false);
            response.setErrorMessage("Invalid response format");
            return response;
        }

        if (content.length() >= 14) {
            String resultCode = content.substring(0, 2);
            String responsePhone = content.substring(2, 14);
            String carrierCode = content.length() > 14 ? content.substring(14) : "";

            response.setResultCode(resultCode);
            response.setPhoneNumber(responsePhone);
            response.setCarrierCode(carrierCode);

            if ("00".equals(resultCode)) {
                response.setSuccess(true);
            } else {
                response.setSuccess(false);
                response.setErrorMessage(parseErrorMessage(resultCode));
                log.warn("SMS send failed - resultCode: {}, message: {}",
                    resultCode, response.getErrorMessage());
            }
        } else {
            response.setSuccess(false);
            response.setErrorMessage("Invalid response format");
            log.error("Invalid response format (too short): {}", content);
        }

        return response;
    }

    private String parseErrorMessage(String resultCode) {
        return switch (resultCode) {
            case "99" -> "인증실패, 포트오류";
            case "98" -> "사용기간만료";
            case "97" -> "잔여코인부족";
            case "96" -> "토큰키 사용 불가";
            case "88" -> "소켓모듈 사용 불가 상태";
            case "87" -> "발송 인증 실패";
            case "85" -> "등록되지 않은 발송번호";
            case "23" -> "데이터오류, 전송날짜오류";
            case "17" -> "지연으로 인한 발송대기 처리";
            default -> "알 수 없는 오류";
        };
    }

    private int byteLength(String text) {
        return text.getBytes().length;
    }

    private String subString(String text, int startIndex, int length) {
        byte[] bytes = text.getBytes();
        if (bytes.length > startIndex + length) {
            return new String(bytes, startIndex, length);
        }
        return text;
    }

    @Getter
    public static class SmsResponse {
        private boolean success;
        private String resultCode;
        private String phoneNumber;
        private String carrierCode;
        private String errorMessage;

        public void setSuccess(boolean success) {
            this.success = success;
        }

        public void setResultCode(String resultCode) {
            this.resultCode = resultCode;
        }

        public void setPhoneNumber(String phoneNumber) {
            this.phoneNumber = phoneNumber;
        }

        public void setCarrierCode(String carrierCode) {
            this.carrierCode = carrierCode;
        }

        public void setErrorMessage(String errorMessage) {
            this.errorMessage = errorMessage;
        }
    }
}
