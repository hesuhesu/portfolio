-- =============================================================================
-- 스텝6 항목명 변경: 「교차 청음 선호도 확인」 → 「현장청음 선호도 확인」
-- - 라벨만 바꾼다. rule_type(CROSS_EXPERIENCE_EXISTS)은 V202610270001 값을 그대로 둔다.
-- - ServiceJourneyMapper.xml 의 item_label 조인과 같은 배포 단위로 적용해야 한다.
-- - 롤백: 역방향 UPDATE 로 구 라벨을 복구한다.
-- =============================================================================

UPDATE journey_checklist_item_template
SET item_label = '현장 청음 선호도 확인',
    updated_at = NOW()
WHERE step_no = 6
  AND item_label = '교차 청음 선호도 확인'
  AND deleted_at IS NULL;
