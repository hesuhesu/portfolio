-- =============================================================================
-- 스텝3 「이경검사」 활성 여정 journey_step_item 백필
-- - 템플릿 INSERT는 V202610271300 (step_no=3, item_label='이경검사', rule_type='OTOSCOPY')
-- - 해당 파일은 템플릿만 넣고 인스턴스를 넣지 않아, 기존 여정 스텝3에 항목이 비어 있다
-- - 신규 여정은 템플릿 기준으로 시드되므로, 여기선 기존 journey_step 에만 보강한다
-- - 이미 연결된 행은 NOT EXISTS 로 건너뛴다 (ux_journey_step_item_unique 충돌 방지)
-- =============================================================================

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
                        AND jt.item_label = '이경검사'
                        AND jt.rule_type = 'OTOSCOPY'
WHERE js.step_no = 3
  AND NOT EXISTS (SELECT 1
                  FROM journey_step_item x
                  WHERE x.journey_step_id = js.journey_step_id
                    AND x.template_item_id = jt.template_item_id);
