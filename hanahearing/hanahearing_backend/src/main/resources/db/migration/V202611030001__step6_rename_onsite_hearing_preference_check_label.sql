-- =============================================================================
-- 스텝6 항목명 변경: 「현장 청음 선호도 확인」 → 「현장청음(카드생성)」
-- - 템플릿(journey_checklist_item_template)과 AI 판정 이력(consultation_journey_ai_evaluation)의 item_label 을 함께 바꾼다.
--   두 테이블 모두 step_no + item_label 정확 일치로 여정 항목과 맞물리므로 한쪽만 바꾸면 사유 툴팁이 끊어진다.
-- - rule_type(ONSITE_EXPERIENCE_EXISTS)은 그대로 둔다.
-- - ServiceJourneyMapper.xml 의 item_label 조인, anos-consultation-evaluable-criteria.json 과 같은 배포 단위로 적용해야 한다.
-- - 롤백: 역방향 UPDATE 로 두 테이블의 구 라벨을 복구한다.
-- =============================================================================

UPDATE journey_checklist_item_template
SET item_label = '현장청음(카드생성)',
    updated_at = NOW()
WHERE step_no = 6
  AND item_label = '현장 청음 선호도 확인'
  AND deleted_at IS NULL;

UPDATE consultation_journey_ai_evaluation
SET item_label = '현장청음(카드생성)'
WHERE step_no = 6
  AND item_label = '현장 청음 선호도 확인';
