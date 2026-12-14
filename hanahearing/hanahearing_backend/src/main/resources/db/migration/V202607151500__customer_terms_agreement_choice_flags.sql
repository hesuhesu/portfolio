-- 개인정보 동의 필수/선택 체크 스냅샷 (PDF 재현용)
ALTER TABLE customer_terms_agreement
    ADD COLUMN IF NOT EXISTS require_agree varchar(1),
    ADD COLUMN IF NOT EXISTS optional1_agree varchar(1),
    ADD COLUMN IF NOT EXISTS optional2_agree varchar(1);

COMMENT ON COLUMN customer_terms_agreement.require_agree IS '필수 동의 Y/N';
COMMENT ON COLUMN customer_terms_agreement.optional1_agree IS '선택동의1(수집·활용) Y/N';
COMMENT ON COLUMN customer_terms_agreement.optional2_agree IS '선택동의2(제3자 제공) Y/N';
