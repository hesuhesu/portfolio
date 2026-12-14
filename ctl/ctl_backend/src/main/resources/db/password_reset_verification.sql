-- 비밀번호 재설정 메일 발송·인증코드 기록 (MariaDB 등 운영 DB 수동 적용)
CREATE TABLE password_reset_verification (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    member_id BIGINT NOT NULL,
    recipient_email VARCHAR(255) NOT NULL,
    auth_code_hash VARCHAR(64) NOT NULL,
    expires_at TIMESTAMP NOT NULL,
    used_at TIMESTAMP NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT password_reset_verification_member_fk
        FOREIGN KEY (member_id) REFERENCES member (id)
);

CREATE INDEX idx_password_reset_verification_member_pending
    ON password_reset_verification (member_id, used_at, created_at DESC);
