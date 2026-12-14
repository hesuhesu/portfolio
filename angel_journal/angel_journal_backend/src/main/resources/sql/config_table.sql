-- 시스템 설정 테이블 생성
-- 인증 방식 등 시스템 설정값을 관리합니다.

CREATE TABLE IF NOT EXISTS config (
    idx INT AUTO_INCREMENT PRIMARY KEY COMMENT '설정 PK',
    type VARCHAR(50) NOT NULL UNIQUE COMMENT '설정 타입 (예: AUTH_WAY)',
    value VARCHAR(100) NOT NULL COMMENT '설정 값',
    created_dt DATETIME DEFAULT CURRENT_TIMESTAMP COMMENT '생성 일시',
    updated_dt DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '수정 일시',

    -- 인덱스
    UNIQUE KEY uk_type (type),
    KEY idx_updated_dt (updated_dt)

) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
COMMENT='시스템 설정';

-- 초기 데이터 (인증 방식: EMAIL 기본값)
INSERT IGNORE INTO config (type, value) VALUES ('AUTH_WAY', 'EMAIL');
