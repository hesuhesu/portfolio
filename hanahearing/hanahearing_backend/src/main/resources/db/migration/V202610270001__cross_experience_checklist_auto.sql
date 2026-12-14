-- 스텝6 「교차 청음 선호도 확인」: 미취소 교차청음체험(CROSS) 1건 이상이면 AUTO 체크
-- rule_type은 템플릿에서 읽으므로 기존 journey_step_item 백필은 없다.
-- allow_manual_yn은 유지한다. 카드가 없을 때 수동 체크가 가능하다.

UPDATE journey_checklist_item_template
SET rule_type = 'CROSS_EXPERIENCE_EXISTS',
    updated_at = NOW()
WHERE step_no = 6
  AND item_label = '교차 청음 선호도 확인'
  AND deleted_at IS NULL;
