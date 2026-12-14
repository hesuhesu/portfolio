-- 스텝12 「6개월 주기 정기 청력검사 SMS 발송」: 정기관리 예약 또는 방문상담/정기관리 상담이면 AUTO 체크
-- rule_type은 템플릿에서 읽으므로 기존 journey_step_item 백필은 없다.
-- allow_manual_yn은 유지한다.

UPDATE journey_checklist_item_template
SET rule_type = 'SEMIANNUAL_HEARING_TEST_SMS',
    updated_at = NOW()
WHERE step_no = 12
  AND item_label = '6개월 주기 정기 청력검사 SMS 발송'
  AND deleted_at IS NULL
  AND COALESCE(rule_type, '') <> 'SEMIANNUAL_HEARING_TEST_SMS';
