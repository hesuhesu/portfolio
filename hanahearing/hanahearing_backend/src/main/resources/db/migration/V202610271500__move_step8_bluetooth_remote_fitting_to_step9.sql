-- =============================================================================
-- 스텝8 → 스텝9 이관: 「제조사 앱 블루투스 연결 및 설명」「원격피팅 프로그램 설치」 (기존 DB용)
-- - 신규 설치는 V202604100002 시드가 STEP8로 시드한 뒤 이 마이그레이션이 STEP9로 옮긴다
-- - rule_type은 MANUAL_ONLY 그대로 유지
-- - sort_order: 스텝9 기존 최대값(60) 뒤에 이어 붙임 (블루투스 70 → 원격피팅 80, 기존 상대 순서 유지)
-- - template_item_id 유지 → 첨부 FK 안전
-- =============================================================================

-- 1) 템플릿 스텝/정렬 이동
UPDATE journey_checklist_item_template
   SET step_no    = 9,
       sort_order = CASE item_label
                        WHEN '제조사 앱 블루투스 연결 및 설명' THEN 70
                        WHEN '원격피팅 프로그램 설치' THEN 80
                    END,
       updated_at = NOW()
 WHERE step_no = 8
   AND item_label IN ('제조사 앱 블루투스 연결 및 설명', '원격피팅 프로그램 설치')
   AND deleted_at IS NULL;

-- 2) 구 STEP8 journey_step에 매달린 journey_step_item 제거 (스텝 불일치 해소)
DELETE FROM journey_step_item jsi
    USING journey_step js,
          journey_checklist_item_template jt
 WHERE jsi.journey_step_id = js.journey_step_id
   AND jsi.template_item_id = jt.template_item_id
   AND jt.item_label IN ('제조사 앱 블루투스 연결 및 설명', '원격피팅 프로그램 설치')
   AND js.step_no = 8;

-- 3) 활성 여정 STEP9에 journey_step_item 재삽입 (reconcile 재평가 전까지 미체크)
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
                        AND jt.item_label IN ('제조사 앱 블루투스 연결 및 설명', '원격피팅 프로그램 설치')
WHERE js.step_no = 9
  AND NOT EXISTS (SELECT 1
                  FROM journey_step_item x
                  WHERE x.journey_step_id = js.journey_step_id
                    AND x.template_item_id = jt.template_item_id);
