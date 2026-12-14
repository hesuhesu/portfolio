-- SMS 메시지 발송 로그 테이블 생성
-- icodekorea를 통해 발송한 모든 SMS의 발송 이력을 기록합니다.

CREATE TABLE IF NOT EXISTS sms_message_log (
    oid INT AUTO_INCREMENT PRIMARY KEY COMMENT '로그 OID',
    phone_number VARCHAR(12) NOT NULL COMMENT '수신번호 (01012345678 형식)',
    sender VARCHAR(12) NOT NULL COMMENT '발신번호',
    message LONGTEXT NOT NULL COMMENT '발송 메시지 내용 (최대 2000 바이트)',
    title VARCHAR(30) COMMENT 'LMS 제목 (SMS는 사용 안함)',
    send_date VARCHAR(12) COMMENT '예약 발송 일시 (yyyyMMddHHmm)',
    result_code VARCHAR(2) COMMENT 'icodekorea 결과 코드 (00=성공)',
    carrier_code VARCHAR(10) COMMENT '이동통신사 관리 코드',
    success_yn CHAR(1) DEFAULT ''N' COMMENT '발송 성공 여부 (Y/N)',
    error_message TEXT COMMENT '에러 메시지',
    created_dt DATETIME DEFAULT CURRENT_TIMESTAMP COMMENT '생성 일시',

    -- 인덱스
    KEY idx_phone_number (phone_number),
    KEY idx_success_yn (success_yn),
    KEY idx_created_dt (created_dt),
    KEY idx_result_code (result_code)

) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
COMMENT='SMS 메시지 발송 로그';
