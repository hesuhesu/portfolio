-- mo_point_balance / mo_point_history (PostgreSQL) — 운영 스키마 정본

CREATE TABLE IF NOT EXISTS mo_point_balance (
    point_balance_id BIGSERIAL PRIMARY KEY,
    app_code_id      BIGINT       NOT NULL,
    balance          BIGINT       NOT NULL DEFAULT 0,
    code             VARCHAR(100) NOT NULL,
    CONSTRAINT uk_mo_point_balance_app_code_id UNIQUE (app_code_id),
    CONSTRAINT fk_mo_point_balance_app_code
        FOREIGN KEY (app_code_id) REFERENCES mo_app_code (app_code_id)
);

CREATE TABLE IF NOT EXISTS mo_point_history (
    point_history_id BIGSERIAL PRIMARY KEY,
    app_code_id      BIGINT       NOT NULL,
    gift_coupon_id   BIGINT,
    before_balance   BIGINT       NOT NULL,
    after_balance    BIGINT       NOT NULL,
    changed_amount   BIGINT       NOT NULL,
    purpose          VARCHAR(64)  NOT NULL,
    detail           VARCHAR(512) NOT NULL,
    created_at       TIMESTAMP    NOT NULL DEFAULT NOW(),
    CONSTRAINT fk_mo_point_history_app_code
        FOREIGN KEY (app_code_id) REFERENCES mo_app_code (app_code_id)
);

CREATE INDEX IF NOT EXISTS idx_mo_point_history_app_code_id
    ON mo_point_history (app_code_id, point_history_id DESC);
