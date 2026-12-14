-- =============================================================================
-- K-APHAB 청각편익 프로파일(24문항 부록, PAGE_170+PAGE_171) + 초기상담 문진(EARLY_CONSULT)
-- 체크리스트 템플릿·journey_step_item 시드는 V202604100002에 통합됨
-- =============================================================================

CREATE TABLE IF NOT EXISTS customer_k_aphab_benefit_profile (
    customer_id BIGINT PRIMARY KEY
        REFERENCES customer (customer_id) ON DELETE CASCADE,
    record_date VARCHAR(8) NOT NULL,
    q1_wo VARCHAR(4),
    q1_w VARCHAR(4),
    q2_wo VARCHAR(4),
    q2_w VARCHAR(4),
    q3_wo VARCHAR(4),
    q3_w VARCHAR(4),
    q4_wo VARCHAR(4),
    q4_w VARCHAR(4),
    q5_wo VARCHAR(4),
    q5_w VARCHAR(4),
    q6_wo VARCHAR(4),
    q6_w VARCHAR(4),
    q7_wo VARCHAR(4),
    q7_w VARCHAR(4),
    q8_wo VARCHAR(4),
    q8_w VARCHAR(4),
    q9_wo VARCHAR(4),
    q9_w VARCHAR(4),
    q10_wo VARCHAR(4),
    q10_w VARCHAR(4),
    q11_wo VARCHAR(4),
    q11_w VARCHAR(4),
    q12_wo VARCHAR(4),
    q12_w VARCHAR(4),
    q13_wo VARCHAR(4),
    q13_w VARCHAR(4),
    q14_wo VARCHAR(4),
    q14_w VARCHAR(4),
    q15_wo VARCHAR(4),
    q15_w VARCHAR(4),
    q16_wo VARCHAR(4),
    q16_w VARCHAR(4),
    q17_wo VARCHAR(4),
    q17_w VARCHAR(4),
    q18_wo VARCHAR(4),
    q18_w VARCHAR(4),
    q19_wo VARCHAR(4),
    q19_w VARCHAR(4),
    q20_wo VARCHAR(4),
    q20_w VARCHAR(4),
    q21_wo VARCHAR(4),
    q21_w VARCHAR(4),
    q22_wo VARCHAR(4),
    q22_w VARCHAR(4),
    q23_wo VARCHAR(4),
    q23_w VARCHAR(4),
    q24_wo VARCHAR(4),
    q24_w VARCHAR(4),
    pdf_file_key VARCHAR(500),
    pdf_generated_at TIMESTAMP,
    early_consult_json JSONB NOT NULL DEFAULT '{}'::jsonb,
    early_consult_complete BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS ix_customer_k_aphab_benefit_profile_updated
    ON customer_k_aphab_benefit_profile (updated_at);

COMMENT ON TABLE customer_k_aphab_benefit_profile IS '스텝8 K-APHAB 부록(24문항) 가~사 응답, 초기상담 문진(JSON/완료), 합본 PDF 메타';

COMMENT ON COLUMN customer_k_aphab_benefit_profile.early_consult_json IS '초기상담 문진표(EARLY_CONSULT_FORM) JR 파라미터 스냅샷(JSON)';
COMMENT ON COLUMN customer_k_aphab_benefit_profile.early_consult_complete IS '초기상담 문진 필수항목 충족 시 true(스텝8 자동체크 조건)';
