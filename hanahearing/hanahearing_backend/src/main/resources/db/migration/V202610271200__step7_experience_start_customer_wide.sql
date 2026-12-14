-- =============================================================================
-- 스텝7: 「체험 개시」 체크항목 추가 + 결제/서명 고객 단위 AUTO (대표설정 불필요)
-- - EXPERIENCE_START_READY: 체험기간(start/end)+계약금(price>0). 체험 없으면 해당없음(충족)
-- - 결제완료·서명·전달: 기존 rule_type 유지, Evaluator는 고객 전체 판매/체험 집계
-- =============================================================================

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
    (7, '체험 개시', TRUE, FALSE, 1, 'EXPERIENCE_START_READY', NULL, 5, NULL, NOW(), NOW())
ON CONFLICT (step_no, item_label) DO UPDATE
SET required_yn = EXCLUDED.required_yn,
    allow_manual_yn = EXCLUDED.allow_manual_yn,
    points = EXCLUDED.points,
    rule_type = EXCLUDED.rule_type,
    rule_param_int = EXCLUDED.rule_param_int,
    sort_order = EXCLUDED.sort_order,
    deleted_at = NULL,
    updated_at = NOW();

-- 활성 여정 스텝7에 신규 템플릿 journey_step_item 백필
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
                        AND jt.item_label = '체험 개시'
WHERE js.step_no = 7
  AND NOT EXISTS (SELECT 1
                  FROM journey_step_item x
                  WHERE x.journey_step_id = js.journey_step_id
                    AND x.template_item_id = jt.template_item_id);

-- 결제·서명·전달 AUTO 보장 (구 MANUAL_ONLY·앵커 의존 잔존 시)
UPDATE journey_checklist_item_template
SET allow_manual_yn = FALSE,
    updated_at = NOW()
WHERE step_no = 7
  AND item_label IN ('결제 완료', '판매계약서, 인도완료증 서명')
  AND deleted_at IS NULL
  AND allow_manual_yn IS DISTINCT FROM FALSE;

UPDATE journey_checklist_item_template
SET rule_type = 'STEP7_DOCS_DELIVERED_BY_CONTEXT',
    allow_manual_yn = FALSE,
    updated_at = NOW()
WHERE step_no = 7
  AND item_label = '판매계약서, 인도완료증 전달'
  AND deleted_at IS NULL
  AND (
    COALESCE(rule_type, '') <> 'STEP7_DOCS_DELIVERED_BY_CONTEXT'
    OR allow_manual_yn IS DISTINCT FROM FALSE
  );
