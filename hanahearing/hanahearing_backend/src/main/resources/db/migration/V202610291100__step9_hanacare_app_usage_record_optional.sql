-- =============================================================================
-- 스텝9 「하나케어 앱 사용 기록」 필수 해제
-- - required_yn = FALSE → UI 빨간 * 제거, FE 필수 미체크(강제완료) 판정에서 제외
-- - 항목·수동체크·이벤트 자동 ON·스텝10~12 EMA 싱크는 유지
-- =============================================================================

UPDATE journey_checklist_item_template
SET required_yn = FALSE,
    updated_at = NOW()
WHERE step_no = 9
  AND item_label IN (
                     '하나케어 앱 사용 기록',
                     '하나케어(본인/보호자) 앱 첫 청취 기록'
    )
  AND deleted_at IS NULL
  AND required_yn IS DISTINCT FROM FALSE;
