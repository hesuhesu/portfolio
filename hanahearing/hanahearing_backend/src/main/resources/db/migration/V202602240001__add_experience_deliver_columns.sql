-- 체험 인도완료 및 계약서/인도완료증 출력 지원
ALTER TABLE experience
    ADD COLUMN IF NOT EXISTS is_delivered BOOLEAN DEFAULT FALSE,
    ADD COLUMN IF NOT EXISTS delivered_at TIMESTAMP NULL;

COMMENT ON COLUMN experience.is_delivered IS '인도 완료 여부';
COMMENT ON COLUMN experience.delivered_at IS '인도 완료 일시';
