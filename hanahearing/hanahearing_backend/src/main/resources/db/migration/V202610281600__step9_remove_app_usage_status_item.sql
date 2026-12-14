-- =============================================================================
-- 스텝9 「앱 사용 현황 확인」 항목 삭제 (소프트 삭제)
-- - 템플릿 행에 deleted_at 만 채운다. 기존 journey_step_item 행은 삭제하지 않는다.
-- - reconcile·완료 판정·조회 쿼리는 모두 템플릿 deleted_at IS NULL 로 조인하므로
--   인스턴스 행은 화면·완료 판정에서 자동으로 빠진다.
-- - 롤백: deleted_at = NULL 로 되돌린다.
-- =============================================================================

UPDATE journey_checklist_item_template
SET deleted_at = NOW(),
    updated_at = NOW()
WHERE step_no = 9
  AND item_label = '앱 사용 현황 확인'
  AND deleted_at IS NULL;
