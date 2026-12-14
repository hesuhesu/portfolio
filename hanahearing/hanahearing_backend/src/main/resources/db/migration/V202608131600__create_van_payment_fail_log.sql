-- VAN 결제 실패 전용 로그 (성공은 기록하지 않음)
CREATE TABLE IF NOT EXISTS van_payment_fail_log (
    van_payment_fail_log_id BIGSERIAL PRIMARY KEY,
    correlation_id          VARCHAR(64),
    phase                   VARCHAR(32)  NOT NULL,
    domain_type             VARCHAR(16)  NOT NULL,
    sale_id                 BIGINT,
    experience_id           BIGINT,
    repair_id               BIGINT,
    franchise_id            BIGINT,
    customer_id             BIGINT,
    user_id                 INTEGER,
    payment_type            INTEGER,
    operation               VARCHAR(16)  NOT NULL DEFAULT 'PAY',
    paid_amount             DOUBLE PRECISION,
    paid_amount_tax         DOUBLE PRECISION,
    paid_amount_no_tax      DOUBLE PRECISION,
    installment_month       VARCHAR(8),
    van_status_code         VARCHAR(16),
    van_reject_code         VARCHAR(16),
    approval_number         VARCHAR(64),
    unique_transaction_id   VARCHAR(128),
    exception_code          VARCHAR(32),
    error_message           TEXT,
    request_payload         TEXT,
    response_payload        TEXT,
    van_requested_at        TIMESTAMPTZ,
    van_responded_at        TIMESTAMPTZ,
    logged_at               TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
    duration_ms             BIGINT,
    client_source           VARCHAR(16),
    log_source              VARCHAR(8)   NOT NULL,
    created_at              TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_van_payment_fail_log_correlation
    ON van_payment_fail_log (correlation_id);

CREATE INDEX IF NOT EXISTS idx_van_payment_fail_log_sale
    ON van_payment_fail_log (sale_id);

CREATE INDEX IF NOT EXISTS idx_van_payment_fail_log_experience
    ON van_payment_fail_log (experience_id);

CREATE INDEX IF NOT EXISTS idx_van_payment_fail_log_repair
    ON van_payment_fail_log (repair_id);

CREATE INDEX IF NOT EXISTS idx_van_payment_fail_log_logged_at
    ON van_payment_fail_log (logged_at DESC);

COMMENT ON TABLE van_payment_fail_log IS 'VAN/결제 서버 실패 로그 (성공 제외)';
COMMENT ON COLUMN van_payment_fail_log.phase IS 'VAN_REQUEST | VAN_RESPONSE | BE_PERSIST | ABORT';
COMMENT ON COLUMN van_payment_fail_log.domain_type IS 'SALE | EXPERIENCE | REPAIR';
COMMENT ON COLUMN van_payment_fail_log.log_source IS 'FE | BE';
COMMENT ON COLUMN van_payment_fail_log.correlation_id IS '한 결제 시도 묶음 UUID';
