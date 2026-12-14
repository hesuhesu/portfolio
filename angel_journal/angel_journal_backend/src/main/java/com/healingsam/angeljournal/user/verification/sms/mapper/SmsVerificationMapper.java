package com.healingsam.angeljournal.user.verification.sms.mapper;

import com.healingsam.angeljournal.user.domain.SmsVerification;
import org.apache.ibatis.annotations.Mapper;

/**
 * SMS 인증 정보 Mapper
 */
@Mapper
public interface SmsVerificationMapper {

    /**
     * 전화번호로 인증 정보 조회
     *
     * @param encryptedPhoneNumber 암호화된 전화번호
     * @return SMS 인증 정보 (없으면 null)
     */
    SmsVerification findByPhoneNumber(String encryptedPhoneNumber);

    /**
     * SMS 인증 정보 생성
     *
     * @param smsVerification SMS 인증 정보
     * @return 영향받은 행 수
     */
    int insertSmsVerification(SmsVerification smsVerification);

    /**
     * SMS 인증 정보 수정
     *
     * @param smsVerification SMS 인증 정보
     * @return 영향받은 행 수
     */
    int updateSmsVerification(SmsVerification smsVerification);
}
