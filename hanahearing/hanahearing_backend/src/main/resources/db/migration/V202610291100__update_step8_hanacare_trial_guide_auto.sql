-- =============================================================================
-- 스텝8 「하나케어(본인/보호자) 앱 활성화 및 Trial(EMA, 첫 착용 가이드) 인증」
-- MANUAL_ONLY → HANACARE_APP_TRIAL_GUIDE_COMPLETE (자동 평가)
-- - 기존 시드 V202604100002 는 checksum 유지 위해 수정하지 않음
-- - required_yn / allow_manual_yn / points / sort_order 는 유지
--   (필수 항목이며 직원이 수동 체크할 수 있도록 allow_manual_yn=TRUE 유지)
-- - 별도 항목 「하나케어앱 OTP 설정」(HANACARE_APP_OTP_LOGIN_EXISTS) 은 변경하지 않음
-- =============================================================================

UPDATE journey_checklist_item_template
SET rule_type = 'HANACARE_APP_TRIAL_GUIDE_COMPLETE',
    updated_at = NOW()
WHERE step_no = 8
  AND item_label = '하나케어(본인/보호자) 앱 활성화 및 Trial(EMA, 첫 착용 가이드) 인증'
  AND deleted_at IS NULL;
