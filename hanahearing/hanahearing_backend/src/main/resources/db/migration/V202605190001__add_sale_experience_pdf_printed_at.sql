-- 스텝7 「판매계약서, 인도완료증 전달」 AUTO: PDF 출력 이력
ALTER TABLE sale
    ADD COLUMN IF NOT EXISTS contract_pdf_printed_at TIMESTAMP,
    ADD COLUMN IF NOT EXISTS deliver_pdf_printed_at TIMESTAMP;

COMMENT ON COLUMN sale.contract_pdf_printed_at IS '판매계약서 PDF 최초 출력 시각(printContract 성공)';
COMMENT ON COLUMN sale.deliver_pdf_printed_at IS '인도완료증 PDF 최초 출력 시각(printDeliver 성공)';

ALTER TABLE experience
    ADD COLUMN IF NOT EXISTS contract_pdf_printed_at TIMESTAMP,
    ADD COLUMN IF NOT EXISTS deliver_pdf_printed_at TIMESTAMP;

COMMENT ON COLUMN experience.contract_pdf_printed_at IS '구매계약서 PDF 최초 출력 시각(printContract 성공)';
COMMENT ON COLUMN experience.deliver_pdf_printed_at IS '인도완료증 PDF 최초 출력 시각(printDeliver 성공)';

-- 스텝7 전달: MANUAL_ONLY → AUTO 규칙
UPDATE journey_checklist_item_template
SET rule_type         = 'STEP7_DOCS_DELIVERED_BY_CONTEXT',
    allow_manual_yn   = FALSE,
    updated_at        = NOW()
WHERE step_no = 7
  AND item_label = '판매계약서, 인도완료증 전달'
  AND deleted_at IS NULL;
