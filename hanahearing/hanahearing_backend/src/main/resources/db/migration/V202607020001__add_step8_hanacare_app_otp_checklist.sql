-- =============================================================================
-- 스텝8 「하나케어앱 OTP 설정」 자동체크 체크리스트 항목 추가
-- - 자동 판정: mo_app_code_otp_history.used_at IS NOT NULL(OTP 발급 + 로그인 성공) 1건 이상
-- - 자동 전용(allow_manual_yn=FALSE), 필수(required_yn=TRUE), 스텝8 최상단(sort_order=5)
-- =============================================================================

-- 템플릿 항목 추가 (기존 행은 유지)
INSERT INTO journey_checklist_item_template (
    step_no,
    item_label,
    required_yn,
    allow_manual_yn,
    points,
    rule_type,
    rule_param_int,
    sort_order,
    deleted_at,
    created_at,
    updated_at
)
VALUES
    (8, '하나케어앱 OTP 설정', TRUE, FALSE, 2, 'HANACARE_APP_OTP_LOGIN_EXISTS', NULL, 5, NULL, NOW(), NOW())
ON CONFLICT (step_no, item_label) DO NOTHING;

-- 활성 여정 스텝8에 신규 템플릿 항목의 journey_step_item 백필
INSERT INTO journey_step_item (journey_step_id, template_item_id, is_checked, created_at, updated_at)
SELECT js.journey_step_id,
       jt.template_item_id,
       FALSE,
       NOW(),
       NOW()
FROM journey_step js
         INNER JOIN journey_checklist_item_template jt
                    ON jt.step_no = js.step_no
                        AND jt.deleted_at IS NULL
                        AND jt.item_label = '하나케어앱 OTP 설정'
WHERE js.step_no = 8
  AND NOT EXISTS (SELECT 1
                  FROM journey_step_item x
                  WHERE x.journey_step_id = js.journey_step_id
                    AND x.template_item_id = jt.template_item_id);
