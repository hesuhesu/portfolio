-- =============================================================================
-- 스텝9 「앱 첫 청취 기록」「앱 사용 현황 확인」 자동체크 rule_type 전환
-- - EMA_LISTENING_RECORD_EXISTS: mo_ema_round 완료(end_at) 이력 1건 이상
-- - EMA_LISTENING_USAGE_RATIO: 첫 청취 이후 + 최근 30일 정규회차(1~4) 완료율(%) >= rule_param_int(50)
-- - allow_manual_yn 유지(TRUE) — 자동 체크 + 수동 보완 가능
-- - 구 이름(MANUAL_ONLY / FIRST_LISTENING_RECORD / APP_USAGE_STATUS)도 동일 값으로 맞춤
-- =============================================================================

UPDATE journey_checklist_item_template
SET rule_type = 'EMA_LISTENING_RECORD_EXISTS',
    rule_param_int = NULL,
    updated_at = NOW()
WHERE step_no = 9
  AND item_label = '하나케어(본인/보호자) 앱 첫 청취 기록'
  AND deleted_at IS NULL
  AND COALESCE(rule_type, '') <> 'EMA_LISTENING_RECORD_EXISTS';

UPDATE journey_checklist_item_template
SET rule_type = 'EMA_LISTENING_USAGE_RATIO',
    rule_param_int = 50,
    updated_at = NOW()
WHERE step_no = 9
  AND item_label = '앱 사용 현황 확인'
  AND deleted_at IS NULL
  AND (
    COALESCE(rule_type, '') <> 'EMA_LISTENING_USAGE_RATIO'
    OR rule_param_int IS DISTINCT FROM 50
  );
