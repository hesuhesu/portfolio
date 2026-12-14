-- SMS 인증 정보 테이블
-- icodekorea SMS 서비스 연동용
-- 작성일: 2025-11-11

CREATE TABLE IF NOT EXISTS sms_verification (
    oid INT AUTO_INCREMENT PRIMARY KEY COMMENT 'PK',
    phone_number VARCHAR(255) NOT NULL COMMENT '휴대폰번호(AES 암호화)',
    code VARCHAR(255) NOT NULL COMMENT '인증번호(AES 암호화)',
    expire_dt DATETIME NOT NULL COMMENT '만료 시간 (5분)',
    verified_yn CHAR(1) DEFAULT 'N' COMMENT '인증 여부(N: 미인증, Y: 인증 완료)',
    verified_dt DATETIME COMMENT '인증 완료 시간',
    regist_dt DATETIME DEFAULT CURRENT_TIMESTAMP COMMENT '생성 일시',
    update_dt DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '수정 일시',

    INDEX idx_phone_number (phone_number),
    INDEX idx_verified_yn (verified_yn),
    INDEX idx_expire_dt (expire_dt)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
COMMENT 'SMS 인증 정보';
