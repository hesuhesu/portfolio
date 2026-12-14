package com.healingsam.angeljournal.user.verification.sms.mapper;

import com.healingsam.angeljournal.user.domain.SmsMessageLog;
import org.apache.ibatis.annotations.Insert;
import org.apache.ibatis.annotations.Mapper;

/**
 * SMS 메시지 발송 로그 Mapper
 *
 * 발송한 SMS의 이력을 데이터베이스에 저장합니다.
 */
@Mapper
public interface SmsMessageLogMapper {

    /**
     * SMS 발송 로그 저장
     *
     * @param smsMessageLog 발송 로그 정보
     * @return 영향받은 행의 수
     */
    int insertSmsMessageLog(SmsMessageLog smsMessageLog);
}
