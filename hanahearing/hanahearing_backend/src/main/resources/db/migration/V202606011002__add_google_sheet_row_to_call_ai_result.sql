-- 구글 시트 append 행 번호 저장 (분류 직후 append, confirm 시 update)
ALTER TABLE call_ai_classification_result
    ADD COLUMN google_sheet_row_number INTEGER NULL;

COMMENT ON COLUMN call_ai_classification_result.google_sheet_row_number IS
    '구글 시트 append 시 1-based 행 번호. confirm update 시 사용';
