-- =============================================================================
-- K-APHAB post(보청기 사용 시) 체크리스트 항목 STEP12 → STEP11 이관 (기존 DB용)
-- - 신규 설치는 V202604100002 시드가 STEP12로 시드한 뒤 이 마이그레이션이 STEP11로 옮긴다
-- - rule_type: K_APHAB_BENEFIT_PROFILE_STEP12_POST_COMPLETE → K_APHAB_BENEFIT_PROFILE_STEP11_POST_COMPLETE
-- - sort_order=60 (스텝11 기존 최대값 50 다음)
-- - journey_step_item 은 DELETE/재삽입하지 않는다. journey_step_id 만 같은 여정 스텝11로 옮겨
--   is_checked / checked_by / checked_at 을 그대로 유지한다
-- =============================================================================

-- 1) 템플릿 스텝/규칙/정렬 이동 (template_item_id 유지 → 첨부 FK 안전)
UPDATE journey_checklist_item_template
   SET step_no    = 11,
       rule_type  = 'K_APHAB_BENEFIT_PROFILE_STEP11_POST_COMPLETE',
       sort_order = 60,
       updated_at = NOW()
 WHERE step_no = 12
   AND item_label = 'K-APHAB post (보청기 사용 시)'
   AND deleted_at IS NULL;

-- 2) 스텝12에 해당 항목이 있는데 같은 여정에 스텝11 journey_step 이 없는 경우
--    (여정 생성 시 1~12 일괄 INSERT 이므로 실무에선 거의 없음)
--    스텝12의 context 를 복사해 스텝11 행을 먼저 만든다.
--    이 행이 없으면 아래 3) UPDATE 대상이 없어 체크 상태가 스텝12에 고립된다.
INSERT INTO journey_step (
    service_journey_id,
    step_no,
    context_type,
    context_id,
    created_at,
    updated_at
)
SELECT DISTINCT
       js12.service_journey_id,
       11,
       js12.context_type,
       js12.context_id,
       NOW(),
       NOW()
FROM journey_step js12
         INNER JOIN journey_step_item jsi
                    ON jsi.journey_step_id = js12.journey_step_id
         INNER JOIN journey_checklist_item_template jt
                    ON jt.template_item_id = jsi.template_item_id
                        AND jt.item_label = 'K-APHAB post (보청기 사용 시)'
                        AND jt.deleted_at IS NULL
WHERE js12.step_no = 12
  AND NOT EXISTS (SELECT 1
                  FROM journey_step js11
                  WHERE js11.service_journey_id = js12.service_journey_id
                    AND js11.step_no = 11);

-- 3) 같은 여정의 스텝11로 journey_step_id 만 변경한다.
--    is_checked / checked_by / checked_at 은 SET 하지 않아 기존 체크 상태를 유지한다.
--    이미 스텝11에 동일 템플릿이 있으면 ux_journey_step_item_unique 충돌을 피하기 위해 건너뛴다.
--    (건너뛴 스텝12 행은 삭제하지 않는다. 체크 상태를 지우지 않기 위함)
UPDATE journey_step_item jsi
   SET journey_step_id = js11.journey_step_id,
       updated_at      = NOW()
  FROM journey_step js12,
       journey_step js11,
       journey_checklist_item_template jt
 WHERE jsi.journey_step_id = js12.journey_step_id
   AND jsi.template_item_id = jt.template_item_id
   AND jt.item_label = 'K-APHAB post (보청기 사용 시)'
   AND jt.deleted_at IS NULL
   AND js12.step_no = 12
   AND js11.service_journey_id = js12.service_journey_id
   AND js11.step_no = 11
   AND NOT EXISTS (SELECT 1
                   FROM journey_step_item x
                   WHERE x.journey_step_id = js11.journey_step_id
                     AND x.template_item_id = jsi.template_item_id);
