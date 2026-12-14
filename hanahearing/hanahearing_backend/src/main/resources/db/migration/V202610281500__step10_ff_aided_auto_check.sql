-- =============================================================================
-- 스텝10 「착용 전후 청취 향상 평가(FF)」 자동체크 rule_type 전환
-- - AUDIOGRAM_FF_AIDED_RULE: 기본(최신) audiogram 기준
--   FF Aided(r_ff·l_ff) 입력 점 수 >= 3 AND 착용 후 어음 표 입력 칸 수(Rt·Lt·Au) >= 3
--   (0 입력도 입력으로 집계)
-- - allow_manual_yn 유지(TRUE) — 자동 체크 + 수동 보완 가능
-- =============================================================================

UPDATE journey_checklist_item_template
SET rule_type = 'AUDIOGRAM_FF_AIDED_RULE',
    rule_param_int = NULL,
    updated_at = NOW()
WHERE step_no = 10
  AND item_label = '착용 전후 청취 향상 평가(FF)'
  AND deleted_at IS NULL
  AND COALESCE(rule_type, '') <> 'AUDIOGRAM_FF_AIDED_RULE';
