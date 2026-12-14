-- =============================================================================
-- K-APHAB Form A (고객당 1행)
-- =============================================================================

CREATE TABLE IF NOT EXISTS customer_k_aphab_form_a (
    customer_id            BIGINT PRIMARY KEY
        REFERENCES customer (customer_id) ON DELETE CASCADE,
    record_date            VARCHAR(8) NOT NULL,
    snapshot_name          VARCHAR(255),
    snapshot_gender        VARCHAR(32),
    snapshot_birth         DATE,
    hearing_aid_wearing    BOOLEAN,
    q1                     SMALLINT,
    q2                     SMALLINT,
    q3                     SMALLINT,
    q4                     SMALLINT,
    q5                     SMALLINT,
    q6                     SMALLINT,
    q7                     SMALLINT,
    q8                     SMALLINT,
    q9                     SMALLINT,
    q10                    SMALLINT,
    pdf_file_key           VARCHAR(500),
    pdf_generated_at       TIMESTAMP,
    created_at             TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at             TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS ix_customer_k_aphab_form_a_updated
    ON customer_k_aphab_form_a (updated_at);

COMMENT ON TABLE customer_k_aphab_form_a IS '스텝2 K-APHAB Form A (보청기 미착용 시 설문)';
COMMENT ON COLUMN customer_k_aphab_form_a.pdf_file_key IS '생성 PDF 저장 키(파일명 UUID) — 다운로드 시 재생성 없이 사용';
