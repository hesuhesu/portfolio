-- SMS 인증 정보 테이블 생성
-- SMS 인증 요청 및 검증 정보를 저장합니다.

CREATE TABLE IF NOT EXISTS sms_verification (
    oid INT AUTO_INCREMENT PRIMARY KEY COMMENT '인증 정보 OID',
    phone_number VARCHAR(1000) NOT NULL COMMENT '휴대폰번호 (AES 암호화)',
    code VARCHAR(1000) NOT NULL COMMENT '인증번호 (AES 암호화)',
    expire_dt DATETIME NOT NULL COMMENT '인증번호 만료 시간',
    verified_yn CHAR(1) DEFAULT 'N' COMMENT '인증 여부 (Y: 인증 완료, N: 미인증)',
    verified_dt DATETIME COMMENT '인증 완료 시간',
    regist_dt DATETIME DEFAULT CURRENT_TIMESTAMP COMMENT '생성 일시',
    update_dt DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '수정 일시',

    -- 인덱스
    UNIQUE KEY uk_phone_number (phone_number(255)),
    KEY idx_verified_yn (verified_yn),
    KEY idx_expire_dt (expire_dt),
    KEY idx_regist_dt (regist_dt)

) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
COMMENT='SMS 인증 정보';
