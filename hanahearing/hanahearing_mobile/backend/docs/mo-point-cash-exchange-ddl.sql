-- mo_point_cash_exchange (PostgreSQL) — 포인트 현금 환전 신청
-- 운영 일괄 반영: mo-point-gift-cash-exchange-ddl.sql 사용 권장
-- 선행: mo_app_code, mo_point_history

CREATE TABLE IF NOT EXISTS mo_point_cash_exchange (
    point_cash_exchange_id BIGSERIAL PRIMARY KEY,
    app_code_id            BIGINT       NOT NULL,
    point_history_id       BIGINT,
    bank                   VARCHAR(100) NOT NULL,
    account_name           VARCHAR(100) NOT NULL,
    account_number         VARCHAR(64)  NOT NULL,
    exchange_points        BIGINT       NOT NULL,
    requested_at           TIMESTAMP    NOT NULL DEFAULT NOW(),
    status                 VARCHAR(32)  NOT NULL DEFAULT 'REQUESTED',
    CONSTRAINT fk_mo_point_cash_exchange_app_code
        FOREIGN KEY (app_code_id) REFERENCES mo_app_code (app_code_id),
    CONSTRAINT fk_mo_point_cash_exchange_history
        FOREIGN KEY (point_history_id) REFERENCES mo_point_history (point_history_id)
);

CREATE INDEX IF NOT EXISTS idx_mo_point_cash_exchange_app_code_id
    ON mo_point_cash_exchange (app_code_id, point_cash_exchange_id DESC);

CREATE INDEX IF NOT EXISTS idx_mo_point_cash_exchange_requested_at
    ON mo_point_cash_exchange (requested_at DESC);
