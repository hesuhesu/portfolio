package com.hanahearing.insurance.service;

import com.baroservice.api.BarobillApiService;
import com.baroservice.ws.ArrayOfString;
import com.baroservice.ws.FaxMessageEx;
import com.hanahearing.common.utils.BarobilFax;
import com.hanahearing.common.utils.DateUtils;
import com.hanahearing.exception.BarobillException;
import com.hanahearing.exception.CommonException;
import com.hanahearing.exception.enums.ExceptionCode;
import com.hanahearing.filemanagement.Service.CommonFileService;
import com.hanahearing.franchise.mapper.FranchiseMapper;
import com.hanahearing.insurance.mapper.FranchiseFaxMapper;
import com.hanahearing.insurance.mapper.FaxResendLogMapper;
import com.hanahearing.taxinvoice.mapper.TaxInvoiceMapper;
import com.hanahearing.domain.FaxResendLog;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.apache.commons.net.ftp.FTPClient;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.core.io.Resource;
import org.springframework.stereotype.Component;
import org.springframework.util.StringUtils;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

import java.io.IOException;
import java.io.InputStream;
import java.time.LocalDateTime;
import java.time.format.DateTimeParseException;
import java.util.ArrayList;
import java.util.List;

@Component
@Slf4j
@RequiredArgsConstructor
@Transactional
public class FaxService {

    private final BarobillApiService barobillApiService;
    private final TaxInvoiceMapper taxInvoiceMapper;
    private final FranchiseMapper franchiseMapper;
    private final FranchiseFaxMapper franchiseFaxMapper;
    private final FaxResendLogMapper faxResendLogMapper;
    private final BarobilFax barobilFax;
    private final CommonFileService commonFileService;
    /** 분할 전송 로그를 이후 실패 롤백과 분리해 커밋하기 위한 자기 프록시 */
    private final ObjectProvider<FaxService> self;

    /** 바로빌 sendFaxFromFTPEx 한 요청당 최대 파일 수 */
    static final int BAROBILL_FAX_MAX_FILES_PER_REQUEST = 10;

    /** 여러 묶음 sendKey를 응답 문자열 하나로 잇는 구분자. 단일 전송에는 넣지 않는다. */
    static final String FAX_BATCH_SEND_KEY_DELIMITER = ",";

    /**
     * 바로빌 1회 한도에 맞춰 파일 키를 앞에서부터 나눈다.
     * 한도 이하는 한 묶음이고, 나머지는 마지막 묶음에 둔다.
     */
    static List<List<String>> partitionFaxFileKeys(List<String> fileKeys) {
        if (fileKeys == null || fileKeys.isEmpty()) {
            return List.of();
        }
        List<List<String>> batches = new ArrayList<>();
        for (int start = 0; start < fileKeys.size(); start += BAROBILL_FAX_MAX_FILES_PER_REQUEST) {
            int end = Math.min(start + BAROBILL_FAX_MAX_FILES_PER_REQUEST, fileKeys.size());
            batches.add(List.copyOf(fileKeys.subList(start, end)));
        }
        return batches;
    }

    /** 묶음이 하나면 그대로, 여러 개면 구분자로 이어 상태 조회가 모든 sendKey를 보게 한다. */
    static String joinFaxSendKeys(List<String> sendKeys) {
        if (sendKeys == null || sendKeys.isEmpty()) {
            return null;
        }
        if (sendKeys.size() == 1) {
            return sendKeys.get(0);
        }
        return String.join(FAX_BATCH_SEND_KEY_DELIMITER, sendKeys);
    }

    /** 응답 sendKey가 구분자를 포함하면 묶음별로 다시 나눈다. */
    static List<String> splitFaxSendKeys(String sendKey) {
        if (!StringUtils.hasText(sendKey) || !sendKey.contains(FAX_BATCH_SEND_KEY_DELIMITER)) {
            if (sendKey == null) {
                return List.of();
            }
            return List.of(sendKey);
        }
        List<String> keys = new ArrayList<>();
        for (String part : sendKey.split(FAX_BATCH_SEND_KEY_DELIMITER, -1)) {
            if (StringUtils.hasText(part)) {
                keys.add(part.trim());
            }
        }
        return keys;
    }

    /**
     * 보조기기 급여청구 팩스 재전송 (로깅 포함)
     * 적합차수 관리가 필요없는 단순 재전송용.
     * 파일이 바로빌 한도를 넘으면 한도씩 순서대로 보낸다.
     */
    public String sendFaxWithLogging(String domain, List<String> fileKeys, 
                                    Integer insuranceDocumentId, Integer franchiseId,
                                    String createdBy) throws Exception {
        List<List<String>> batches = partitionFaxFileKeys(fileKeys);
        // 10개 이하는 기존과 같이 1회 전송하고 sendKey 하나만 반환한다.
        if (batches.size() <= 1) {
            return sendFaxBatchWithLogging(domain, fileKeys, insuranceDocumentId, franchiseId, createdBy, false);
        }

        log.info("바로빌 팩스 파일 수 제한으로 분할 전송 - insuranceId: {}, franchiseId: {}, 전체 {}개, 묶음 {}개",
            insuranceDocumentId, franchiseId, fileKeys.size(), batches.size());

        List<String> sendKeys = new ArrayList<>();
        for (int batchIndex = 0; batchIndex < batches.size(); batchIndex++) {
            List<String> batchFileKeys = batches.get(batchIndex);
            try {
                String sendKey = sendFaxBatchWithLogging(
                    domain, batchFileKeys, insuranceDocumentId, franchiseId, createdBy, true);
                sendKeys.add(sendKey);
                log.info("팩스 분할 묶음 전송 성공 - {}/{}번째, 파일 {}개, sendKey: {}",
                    batchIndex + 1, batches.size(), batchFileKeys.size(), sendKey);
            } catch (Exception e) {
                // 이미 접수된 앞 묶음은 취소하지 않는다. 성공 건수는 로그에만 남기고 기존 예외를 그대로 전달한다.
                log.error("팩스 분할 전송 중단 - {}/{}번째 묶음 실패, 성공 묶음 {}건. 이미 전송된 팩스는 유지. insuranceId: {}, franchiseId: {}",
                    batchIndex + 1, batches.size(), sendKeys.size(), insuranceDocumentId, franchiseId, e);
                throw e;
            }
        }
        return joinFaxSendKeys(sendKeys);
    }

    /**
     * 파일 묶음 하나를 바로빌에 보내고 fax_resend_log 한 건을 남긴다.
     * 분할 전송의 성공 묶음은 다음 묶음 실패로 로그가 롤백되지 않게 바로 커밋한다.
     */
    private String sendFaxBatchWithLogging(String domain, List<String> fileKeys,
                                           Integer insuranceDocumentId, Integer franchiseId,
                                           String createdBy, boolean commitLogImmediately) throws Exception {
        String sendKey = null;
        FaxResendLog resendLog = null;

        try {
            sendKey = sendFax(domain, fileKeys, franchiseId);

            resendLog = FaxResendLog.builder()
                .insuranceDocumentId(insuranceDocumentId)
                .franchiseId(franchiseId)
                .sendKey(sendKey)
                .fileKeys(String.join(",", fileKeys))
                .fileCount(fileKeys.size())
                .status(FaxResendLog.STATUS_SENDING)
                .transmittedAt(LocalDateTime.now())
                .createdBy(createdBy)
                .build();

            try {
                var detail = franchiseMapper.getFranchiseDetail(franchiseId);
                var faxNumber = franchiseFaxMapper.getFax(franchiseId);
                resendLog.setSenderNumber(detail.getPhone());
                resendLog.setReceiverNumber(faxNumber != null ? faxNumber.getFax() : null);
            } catch (Exception e) {
                log.warn("팩스 번호 조회 실패: {}", e.getMessage());
            }

            if (commitLogImmediately) {
                self.getObject().saveFaxResendLog(resendLog);
            } else {
                faxResendLogMapper.insertLog(resendLog);
            }

            log.info("보조기기 팩스 재전송 시작 - insuranceId: {}, franchiseId: {}, 파일 {}개, sendKey: {}",
                insuranceDocumentId, franchiseId, fileKeys.size(), sendKey);

            return sendKey;

        } catch (Exception e) {
            if (sendKey != null && resendLog != null) {
                faxResendLogMapper.updateStatus(sendKey, FaxResendLog.STATUS_FAILED, e.getMessage());
            }

            log.error("보조기기 팩스 재전송 실패 - insuranceId: {}, franchiseId: {}, error: {}",
                insuranceDocumentId, franchiseId, e.getMessage(), e);

            throw e;
        }
    }

    /** 분할 전송에서 성공한 묶음 로그를 이후 실패와 분리해 저장한다. */
    @Transactional(propagation = Propagation.REQUIRES_NEW)
    public void saveFaxResendLog(FaxResendLog resendLog) {
        faxResendLogMapper.insertLog(resendLog);
    }
    
    public String sendFax(String domain, List<String> fileKeys, int franchiseId) throws Exception {
        // 원본 리스트 보호를 위해 새 리스트 생성
        List<String> uploadFileNames = new ArrayList<>();
        ArrayList<InputStream> in = new ArrayList<>();

        for (String fileKey : fileKeys) {
            Resource resource = commonFileService.getResource(domain, fileKey);
            var splits = resource.getFilename().split("\\.");

            // 파일 확장자 추가
            String uploadFileName = fileKey;
            if (splits.length >= 2) {
                uploadFileName += "." + splits[splits.length - 1].toLowerCase();
            }

            uploadFileNames.add(uploadFileName);
            in.add(resource.getInputStream());
        }

        return sendFax(in, uploadFileNames, franchiseId);
    }

    /**
     * 다중 팩스 보내기
     * @param in
     * @param uploadFile
     * @param franchiseId
     * @return
     * @throws IOException
     */
    private String sendFax(List<InputStream> in, List<String> uploadFile, int franchiseId) throws IOException {
        var detail = franchiseMapper.getFranchiseDetail(franchiseId);
        var faxNumber = franchiseFaxMapper.getFax(franchiseId);

        if(detail == null || !StringUtils.hasText(detail.getPhone()))
            throw new CommonException(ExceptionCode.SENDER_FAX_NUMBER_FORMAT_ERROR);

        if(faxNumber == null || !StringUtils.hasText(faxNumber.getFax()))
            throw new CommonException(ExceptionCode.RECEIVER_FAX_NUMBER_FORMAT_ERROR);

        return sendFax(in, uploadFile, detail.getPhone(), faxNumber.getFax());
    }

    private String sendFax(List<InputStream> inn, List<String> uploadFiles, String fromNumber, String toNumber) throws IOException {
        FTPClient client = barobilFax.get();

        try {
            for(int i=0; i < inn.size(); i++) {
                InputStream in = inn.get(i);
                try {
                    String uploadFile = uploadFiles.get(i);
                    String remoteAbsPath = "/" + uploadFile;

                    boolean stored = client.storeFile(remoteAbsPath, in);

                    if (!stored) {
                        throw new IOException("storeFile 실패: " + client.getReplyString());
                    }
                }finally {
                    try { in.close(); } catch (Exception ignore) {}
                }
            }
        } finally {
            try { client.logout(); } catch (Exception ignore) {}
            try { client.disconnect(); } catch (Exception ignore) {}
        }

        var barobillInfo = taxInvoiceMapper.getBrobillInfoFromFranchise(9999);
        String k = barobillInfo.getBarobillCertKey();
        String bno = barobillInfo.getBarobillCorpNum().replaceAll("-", "");
        String bid = barobillInfo.getBarobillContactId();

        ArrayOfString uploadFileArr = new ArrayOfString();

        for(int i=0; i < uploadFiles.size(); i++) {
            uploadFileArr.getString().add(uploadFiles.get(i));
        }

        String sendKey = barobillApiService.fax.sendFaxFromFTPEx(k, bno, bid, uploadFiles.size(), uploadFileArr, fromNumber, toNumber, "", "", "", "");

        // 음수 5자리 = API 호출 실패 (바로빌 에러 코드)
        if (sendKey != null && sendKey.matches("-\\d{5}")) {
            int errorCode = Integer.parseInt(sendKey);
            log.error("바로빌 팩스 API 호출 실패 - errorCode: {}, from: {}, to: {}", errorCode, fromNumber, toNumber);
            throw new BarobillException(errorCode);
        }

        log.info("팩스 전송 성공 - sendKey: {}, 파일 {}개", sendKey, uploadFiles.size());
        return sendKey;
    }

    public void getFaxStatus(String sendKey) {
        var barobillInfo = taxInvoiceMapper.getBrobillInfoFromFranchise(9999);
        String k = barobillInfo.getBarobillCertKey();
        String bno = barobillInfo.getBarobillCorpNum().replaceAll("-", "");

        // getFaxMessageEx를 사용하여 상태 코드와 SendResult를 함께 가져옴
        FaxMessageEx message = barobillApiService.fax.getFaxMessageEx(k, bno, sendKey);
        int state = message.getSendState();
        String result = message.getSendResult();

        log.info("팩스 상태 조회 - sendKey: {}, state: {}, result: {}", sendKey, state, result);

        // 전송 시점(sendDT)이 1일 경과한 건은 재시도 의미 없이 실패로 갱신
        String sendDtStr = message.getSendDT();
        if (StringUtils.hasText(sendDtStr)) {
            try {
                LocalDateTime sendDt = LocalDateTime.parse(sendDtStr, DateUtils.YYYYMMDDHHMMSS);
                if (sendDt.isBefore(LocalDateTime.now().minusDays(1))) {
                    String errorMessage = "전송 시점 1일 경과로 실패 처리";
                    log.warn("팩스 1일 경과 건 실패 처리 - sendKey: {}, sendDT: {}", sendKey, sendDtStr);
                    faxResendLogMapper.updateStatus(sendKey, FaxResendLog.STATUS_FAILED, errorMessage);
                    throw new CommonException(ExceptionCode.FAX_TRANSIT_ERROR);
                }
            } catch (DateTimeParseException e) {
                log.debug("sendDT 파싱 무시 - sendKey: {}, sendDT: {}", sendKey, sendDtStr);
            }
        }

        // 음수 = API 호출 실패
        if (state < 0) {
            log.error("바로빌 팩스 상태 조회 API 호출 실패 - sendKey: {}, errorCode: {}", sendKey, state);
            updateResendLogStatusWithResult(sendKey, state, result);
            throw new BarobillException(state);
        }

        // 상태 코드 처리
        if (state == 0 || state == 1 || state == 2) {
            // 0: 파일 변환 대기중, 1: 파일 변환중, 2: 파일 변환완료 (전송중)
            updateResendLogStatusWithResult(sendKey, state, result);
            throw new CommonException(ExceptionCode.FAX_SENDING);
        }

        if (state == 3) {
            // 3: 전송 완료 - SendResult로 성공/실패 판단
            if ("802".equals(result)) {
                log.info("팩스 전송 성공 - sendKey: {}", sendKey);
                updateResendLogStatusWithResult(sendKey, state, result);
                return; // 성공
            } else {
                log.error("팩스 전송 실패 - sendKey: {}, resultCode: {}", sendKey, result);
                updateResendLogStatusWithResult(sendKey, state, result);
                throw new CommonException(ExceptionCode.FAX_TRANSIT_ERROR);
            }
        }

        // 4: DB항목 오류, 5: 파일 변환 오류, 7: 전송 실패
        log.error("팩스 전송 오류 - sendKey: {}, state: {}", sendKey, state);
        updateResendLogStatusWithResult(sendKey, state, result);
        throw new CommonException(ExceptionCode.FAX_TRANSIT_ERROR);
    }
    
    /**
     * 재전송 로그 상태 업데이트 (SendResult 포함)
     * 팩스 상태 코드:
     * - 0,1,2: 전송중
     * - 3: 완료 (성공/실패는 SendResult로 구분)
     *   - SendResult == "802": 전송 성공
     *   - SendResult != "802": 전송 실패
     * - 4,5,7: 실패
     * - 음수: API 호출 실패
     */
    private void updateResendLogStatusWithResult(String sendKey, int statusCode, String sendResult) {
        try {
            FaxResendLog resendLog = faxResendLogMapper.findBySendKey(sendKey);
            if (resendLog != null) {
                String status = null;
                String errorMessage = null;

                if (statusCode < 0) {
                    // 음수 = API 호출 실패
                    status = FaxResendLog.STATUS_FAILED;
                    errorMessage = "바로빌 API 호출 실패 (코드: " + statusCode + ")";
                } else if (statusCode == 0 || statusCode == 1 || statusCode == 2) {
                    // 0: 파일 변환 대기중, 1: 파일 변환중, 2: 파일 변환완료 (전송중)
                    status = FaxResendLog.STATUS_SENDING;
                } else if (statusCode == 3) {
                    // 3: 전송 완료 - SendResult로 성공/실패 판단
                    if ("802".equals(sendResult)) {
                        status = FaxResendLog.STATUS_COMPLETED;
                        log.info("팩스 재전송 완료 - sendKey: {}", sendKey);
                    } else {
                        status = FaxResendLog.STATUS_FAILED;
                        errorMessage = "팩스 전송 실패 (결과코드: " + sendResult + ")";
                        log.error("팩스 재전송 실패 - sendKey: {}, resultCode: {}", sendKey, sendResult);
                    }
                } else if (statusCode == 4) {
                    // 4: DB항목 오류
                    status = FaxResendLog.STATUS_FAILED;
                    errorMessage = "DB항목 오류";
                } else if (statusCode == 5) {
                    // 5: 파일 변환 오류
                    status = FaxResendLog.STATUS_FAILED;
                    errorMessage = "파일 변환 오류";
                } else if (statusCode == 7) {
                    // 7: 전송 실패
                    status = FaxResendLog.STATUS_FAILED;
                    errorMessage = "팩스 전송 실패";
                    log.error("팩스 재전송 실패 - sendKey: {}", sendKey);
                } else {
                    // 기타 알 수 없는 상태
                    status = FaxResendLog.STATUS_FAILED;
                    errorMessage = "알 수 없는 상태 (코드: " + statusCode + ")";
                }

                if (status != null) {
                    faxResendLogMapper.updateStatus(sendKey, status, errorMessage);
                }
            }
        } catch (Exception e) {
            log.warn("재전송 로그 상태 업데이트 실패 - sendKey: {}, error: {}", sendKey, e.getMessage());
            // 로그 업데이트 실패는 무시하고 계속 진행
        }
    }

    /**
     * 가맹점 팩스번호 조회
     */
    public String getFranchiseFaxNumber(Integer franchiseId) {
        var franchiseFax = franchiseFaxMapper.getFax(franchiseId);
        return franchiseFax != null ? franchiseFax.getFax() : null;
    }

    /**
     * 가맹점 팩스번호 수정 (UPSERT)
     */
    @Transactional
    public void updateFranchiseFaxNumber(Integer franchiseId, String faxNumber) {
        // 공백 제거 및 검증
        String cleanedFax = faxNumber != null ? faxNumber.trim() : "";

        // 기존 팩스번호 확인
        var existing = franchiseFaxMapper.getFax(franchiseId);

        if (existing == null) {
            // 없으면 INSERT
            franchiseFaxMapper.insertFax(franchiseId, cleanedFax);
        } else {
            // 있으면 UPDATE
            franchiseFaxMapper.updateFax(franchiseId, cleanedFax);
        }
    }
}
