-- mo_terms_agreement (PostgreSQL) — 모바일 약관 동의 이력 정본
-- 공용 terms 테이블(anos 와 동일)에 어떤 약관/버전을 동의했는지 앱코드 단위로 보관한다.
-- mo_app_code.terms_agreed_at(타임스탬프)는 그대로 유지하고, 본 테이블이 약관별 상세 이력을 담당한다.

CREATE TABLE IF NOT EXISTS mo_terms_agreement (
    mo_terms_agreement_id BIGSERIAL PRIMARY KEY,
    app_code_id   BIGINT    NOT NULL,
    terms_id      INTEGER   NOT NULL,
    terms_version VARCHAR(100),
    agreed        BOOLEAN   NOT NULL DEFAULT TRUE,
    agreed_at     TIMESTAMP NOT NULL DEFAULT NOW(),
    created_at    TIMESTAMP NOT NULL DEFAULT NOW(),
    updated_at    TIMESTAMP,
    CONSTRAINT uk_mo_terms_agreement UNIQUE (app_code_id, terms_id),
    CONSTRAINT fk_mo_terms_agreement_app_code
        FOREIGN KEY (app_code_id) REFERENCES mo_app_code (app_code_id)
);

CREATE INDEX IF NOT EXISTS idx_mo_terms_agreement_app_code_id
    ON mo_terms_agreement (app_code_id);
