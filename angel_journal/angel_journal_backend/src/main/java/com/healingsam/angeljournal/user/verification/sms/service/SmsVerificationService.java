package com.healingsam.angeljournal.user.verification.sms.service;

import com.healingsam.angeljournal.common.utils.AesUtils;
import com.healingsam.angeljournal.common.utils.SmsUtils;
import com.healingsam.angeljournal.user.config.IcodeSmsConfig;
import com.healingsam.angeljournal.user.domain.SmsMessageLog;
import com.healingsam.angeljournal.user.domain.SmsVerification;
import com.healingsam.angeljournal.user.exception.CommonException;
import com.healingsam.angeljournal.user.exception.enums.ExceptionCode;
import com.healingsam.angeljournal.user.verification.sms.client.IcodeSmsClient;
import com.healingsam.angeljournal.user.verification.sms.dto.req.SmsVerificationCodeReq;
import com.healingsam.angeljournal.user.verification.sms.dto.req.SmsVerificationReq;
import com.healingsam.angeljournal.user.verification.sms.mapper.SmsMessageLogMapper;
import com.healingsam.angeljournal.user.verification.sms.mapper.SmsVerificationMapper;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;

/**
 * SMS 인증 서비스
 * Email 인증 패턴을 참고하여 구현
 */
@Service
@RequiredArgsConstructor
@Slf4j
public class SmsVerificationService {

    private final SmsVerificationMapper smsVerificationMapper;
    private final SmsMessageLogMapper smsMessageLogMapper;
    private final IcodeSmsClient icodeSmsClient;
    private final IcodeSmsConfig icodeSmsConfig;

    /**
     * 인증번호 만료 시간 (분)
     */
    private static final int CODE_EXPIRE_MINUTES = 5;

    /**
     * SMS 인증 코드 요청 (Email 패턴과 동일)
     *
     * @param request SMS 인증번호 요청 정보
     */
    @Transactional
    public void saveSmsVerificationCode(SmsVerificationCodeReq request) {
        String maskedPhone = SmsUtils.maskPhoneNumber(request.getPhoneNumber());
        log.info("SMS 인증 요청 코드 생성 시작 - phoneNumber: {}", maskedPhone);

        // SMS 기능 활성화 확인
        if (!icodeSmsConfig.isEnabled()) {
            log.error("SMS 기능이 비활성화되어 있습니다.");
            throw new CommonException(ExceptionCode.SMS_SERVICE_DISABLED);
        }

        // 전화번호 정규화 (하이픈 제거)
        String normalizedPhone = SmsUtils.formatPhoneNumber(request.getPhoneNumber());

        // 인증번호 생성
        String code = SmsUtils.generateCode();

        // 전화번호/인증번호 암호화
        String encryptedPhone = AesUtils.encrypt(normalizedPhone);
        String encryptedCode = AesUtils.encrypt(code);

        // 기존 인증 정보 조회
        SmsVerification smsVerification = smsVerificationMapper.findByPhoneNumber(encryptedPhone);

        int result;
        if (smsVerification != null) {
            // 기존 정보 업데이트
            smsVerification.setExpireDt(LocalDateTime.now().plusMinutes(CODE_EXPIRE_MINUTES));
            smsVerification.setVerifiedYn('N');
            smsVerification.setVerifiedDt(null);
            smsVerification.setCode(encryptedCode);

            result = smsVerificationMapper.updateSmsVerification(smsVerification);
        } else {
            // 신규 생성
            smsVerification = SmsVerification.builder()
                .phoneNumber(encryptedPhone)
                .code(encryptedCode)
                .expireDt(LocalDateTime.now().plusMinutes(CODE_EXPIRE_MINUTES))
                .verifiedYn('N')
                .build();

            result = smsVerificationMapper.insertSmsVerification(smsVerification);
        }

        if (result < 1) {
            log.error("SMS 인증 요청 코드 생성 실패 - phoneNumber: {}", maskedPhone);
            throw new CommonException(ExceptionCode.SMS_VERIFICATION_REQUEST_CODE_ERROR);
        }

        // icodekorea API로 SMS 발송
        sendSmsCode(normalizedPhone, code);

        log.info("SMS 인증 요청 코드 생성 완료 - phoneNumber: {}", maskedPhone);
    }

    /**
     * SMS 인증 코드 검증
     *
     * @param request SMS 인증번호 검증 요청 정보
     */
    @Transactional
    public void verifyCode(SmsVerificationReq request) {
        String maskedPhone = SmsUtils.maskPhoneNumber(request.getPhoneNumber());
        log.info("SMS 인증 처리 시작 - phoneNumber: {}", maskedPhone);

        String normalizedPhone = SmsUtils.formatPhoneNumber(request.getPhoneNumber());
        String encryptedPhone = AesUtils.encrypt(normalizedPhone);

        // 인증 정보 조회
        SmsVerification smsVerification = smsVerificationMapper.findByPhoneNumber(encryptedPhone);

        if (smsVerification == null) {
            log.error("인증번호 요청 이력이 없는 전화번호 - phoneNumber: {}", maskedPhone);
            throw new CommonException(ExceptionCode.SMS_VERIFICATION_PHONE_NOT_REQUESTED);
        }

        // 만료 시간 확인
        if (LocalDateTime.now().isAfter(smsVerification.getExpireDt())) {
            log.error("SMS 인증번호 만료 - phoneNumber: {}", maskedPhone);
            throw new CommonException(ExceptionCode.SMS_VERIFICATION_CODE_EXPIRE);
        }

        // 인증번호 검증
        String encryptedCode = AesUtils.encrypt(request.getCode());
        if (!smsVerification.getCode().equals(encryptedCode)) {
            log.error("SMS 인증번호 불일치 - phoneNumber: {}", maskedPhone);
            throw new CommonException(ExceptionCode.SMS_VERIFICATION_CODE_NOT_VALID);
        }

        // 인증 완료 처리
        smsVerification.setVerifiedYn('Y');
        smsVerification.setVerifiedDt(LocalDateTime.now());

        int result = smsVerificationMapper.updateSmsVerification(smsVerification);
        if (result < 1) {
            throw new CommonException(ExceptionCode.SMS_VERIFICATION_UPDATE_FAILED);
        }

        log.info("SMS 인증 성공 - phoneNumber: {}", maskedPhone);
    }

    /**
     * icodekorea Socket을 통한 SMS 발송 (내부 메서드)
     *
     * Socket 통신으로 SMS를 발송하고 발송 이력을 DB에 기록합니다.
     * 발송 메시지는 90 byte 이하면 SMS, 초과하면 LMS로 자동 판단됩니다.
     *
     * @param phoneNumber 전화번호 (하이픈 제거, 01012345678 형식)
     * @param code 인증번호 (6자리)
     */
    private void sendSmsCode(String phoneNumber, String code) {
        String maskedPhone = SmsUtils.maskPhoneNumber(phoneNumber);
        String message = String.format(
            "[천사일지] 인증번호는 [%s]입니다. 5분 내에 입력해주세요.",
            code
        );

        log.info("SMS 발송 시작 - phoneNumber: {}", maskedPhone);

        // SMS 발송
        IcodeSmsClient.SmsResponse response = null;
        try {
            response = icodeSmsClient.sendSms(phoneNumber, message, "", null);
        } catch (CommonException e) {
            // 발송 실패 - 로그만 기록하고 예외 던지기
            saveSmsLog(phoneNumber, message, "", null, "00", "", 'N', "Socket 통신 실패");
            throw e;
        } catch (Exception e) {
            // 예상치 못한 에러
            log.error("SMS 발송 중 예상치 못한 에러: {}", e.getMessage(), e);
            saveSmsLog(phoneNumber, message, "", null, "00", "", 'N', e.getMessage());
            throw new CommonException(ExceptionCode.SMS_VERIFICATION_SEND_SMS_FAILED);
        }

        // 발송 결과 로그 기록
        if (response.isSuccess()) {
            log.info("SMS 발송 성공 - phoneNumber: {}, resultCode: {}",
                     maskedPhone, response.getResultCode());
            saveSmsLog(phoneNumber, message, "", null,
                      response.getResultCode(), response.getCarrierCode(), 'Y', null);
        } else {
            log.warn("SMS 발송 실패 - phoneNumber: {}, resultCode: {}, errorMessage: {}",
                     maskedPhone, response.getResultCode(), response.getErrorMessage());
            saveSmsLog(phoneNumber, message, "", null,
                      response.getResultCode(), response.getCarrierCode(), 'N', response.getErrorMessage());

            // 발송 실패는 예외 발생
            throw new CommonException(ExceptionCode.SMS_VERIFICATION_SEND_SMS_FAILED);
        }
    }

    /**
     * SMS 발송 로그 저장
     *
     * @param phoneNumber 수신번호
     * @param message 메시지 내용
     * @param title 제목
     * @param sendDate 예약 발송 일시
     * @param resultCode 결과 코드
     * @param carrierCode 이통사 코드
     * @param successYn 성공 여부
     * @param errorMessage 에러 메시지
     */
    private void saveSmsLog(String phoneNumber, String message, String title, String sendDate,
                           String resultCode, String carrierCode, Character successYn, String errorMessage) {
        try {
            SmsMessageLog smsMessageLog = SmsMessageLog.builder()
                .phoneNumber(phoneNumber)
                .sender(icodeSmsConfig.getSender())
                .message(message)
                .title(title)
                .sendDate(sendDate)
                .resultCode(resultCode)
                .carrierCode(carrierCode)
                .successYn(successYn)
                .errorMessage(errorMessage)
                .build();

            int result = smsMessageLogMapper.insertSmsMessageLog(smsMessageLog);
            if (result < 1) {
                log.warn("SMS 로그 저장 실패");
            }
        } catch (Exception e) {
            log.error("SMS 로그 저장 중 에러: {}", e.getMessage(), e);
            // 로그 저장 실패해도 발송 처리는 계속 진행
        }
    }
}
