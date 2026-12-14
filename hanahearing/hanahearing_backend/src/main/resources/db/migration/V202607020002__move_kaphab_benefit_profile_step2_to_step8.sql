-- =============================================================================
-- K-APHAB 청각편익 프로파일(24문항 부록) 체크리스트 항목 STEP2 → STEP8 이관 (기존 DB용)
-- - 신규 설치는 V202604100002 시드가 이미 STEP8로 시드하므로 아래 블록은 모두 no-op
-- - rule_type: K_APHAB_BENEFIT_PROFILE_STEP2_COMPLETE → K_APHAB_BENEFIT_PROFILE_STEP8_COMPLETE
-- - sort_order=6 (스텝8 OTP=5 다음)
-- =============================================================================

-- 1) 템플릿 스텝/규칙/정렬 이동 (template_item_id 유지 → 첨부 FK 안전)
UPDATE journey_checklist_item_template
   SET step_no    = 8,
       rule_type  = 'K_APHAB_BENEFIT_PROFILE_STEP8_COMPLETE',
       sort_order = 6,
       updated_at = NOW()
 WHERE step_no = 2
   AND item_label = 'K-APHAB 청각편익 프로파일 (24문항 부록)'
   AND deleted_at IS NULL;

-- 2) 구 STEP2 journey_step에 매달린 journey_step_item 제거 (스텝 불일치 해소)
DELETE FROM journey_step_item jsi
    USING journey_step js,
          journey_checklist_item_template jt
 WHERE jsi.journey_step_id = js.journey_step_id
   AND jsi.template_item_id = jt.template_item_id
   AND jt.item_label = 'K-APHAB 청각편익 프로파일 (24문항 부록)'
   AND js.step_no = 2;

-- 3) 활성 여정 STEP8에 journey_step_item 재삽입 (reconcile 재평가로 AUTO 체크 복원)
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
                        AND jt.item_label = 'K-APHAB 청각편익 프로파일 (24문항 부록)'
WHERE js.step_no = 8
  AND NOT EXISTS (SELECT 1
                  FROM journey_step_item x
                  WHERE x.journey_step_id = js.journey_step_id
                    AND x.template_item_id = jt.template_item_id);
