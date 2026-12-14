-- =============================================================================
-- 스텝9 「하나케어 앱 사용 기록」 이벤트 발동 + 스텝10·11·12 EMA 싱크 전환
-- 1) 「하나케어 앱 사용 기록」 rule_type → MANUAL_ONLY
--    reconcile 이 판정하지 않으며, 자동 발동은 HanacareAppUsageAutoCheckService 가
--    스텝8 인증 체크·앱 코드 발급 이벤트 시점에 1회 처리한다. 수동 ON/OFF 는 항상 허용된다.
-- 2) EMA 3행(스텝10 「EMA 기반 피드백/불편사항 반영」, 스텝11·12 「EMA·청력 변화 기반 피팅 재조정」)
--    rule_type → HANACARE_APP_USAGE_RECORD_SYNC, allow_manual_yn → FALSE
-- 3) 기존 활성 여정 backfill
--    a. 스텝8 인증 체크 + mo_app_code 존재 + 「하나케어 앱 사용 기록」 OFF → ON (AUTO)
--    b. EMA 3행 is_checked 를 「하나케어 앱 사용 기록」 상태와 일치 (ON → AUTO, OFF → 미체크)
--    기존 mo_ema 기준 AUTO 체크분은 유지한다 (Q2 결정).
-- 4) 백업 테이블 journey_step_item_hanacare_sync_bak 를 0)에서 생성하고 5)에서 DROP 한다 (이 마이그레이션 안에서만 쓰는 임시 테이블)
-- =============================================================================

-- 0) 롤백용 백업: 변경 대상 행(X·EMA 3행)의 변경 전 상태
CREATE TABLE journey_step_item_hanacare_sync_bak AS
SELECT jsi.journey_step_item_id,
       jsi.journey_step_id,
       jsi.template_item_id,
       jsi.is_checked,
       jsi.checked_by,
       jsi.checked_at,
       jsi.updated_at,
       NOW() AS backed_up_at
FROM journey_step_item jsi
         INNER JOIN journey_checklist_item_template jt
                    ON jt.template_item_id = jsi.template_item_id
WHERE jt.deleted_at IS NULL
  AND (
        (jt.step_no = 9 AND jt.item_label = '하나케어 앱 사용 기록')
        OR (jt.step_no = 10 AND jt.item_label = 'EMA 기반 피드백/불편사항 반영')
        OR (jt.step_no IN (11, 12) AND jt.item_label = 'EMA·청력 변화 기반 피팅 재조정')
    );

-- 1) 「하나케어 앱 사용 기록」: reconcile 판정 제외 (수동 전용 + 이벤트 발동)
UPDATE journey_checklist_item_template
SET rule_type = 'MANUAL_ONLY',
    rule_param_int = NULL,
    updated_at = NOW()
WHERE step_no = 9
  AND item_label = '하나케어 앱 사용 기록'
  AND deleted_at IS NULL;

-- 2) EMA 3행: 스텝9 항목 싱크 규칙, 수동 변경 불가
UPDATE journey_checklist_item_template
SET rule_type = 'HANACARE_APP_USAGE_RECORD_SYNC',
    allow_manual_yn = FALSE,
    updated_at = NOW()
WHERE deleted_at IS NULL
  AND (
        (step_no = 10 AND item_label = 'EMA 기반 피드백/불편사항 반영')
        OR (step_no IN (11, 12) AND item_label = 'EMA·청력 변화 기반 피팅 재조정')
    );

-- 3a) backfill: 스텝8 인증 체크 + 앱 코드 존재 + 사용 기록 OFF → ON (AUTO)
UPDATE journey_step_item jsi
SET is_checked = TRUE,
    checked_by = 'AUTO',
    checked_at = NOW(),
    updated_at = NOW()
FROM journey_step js,
     service_journey sj,
     journey_checklist_item_template jt
WHERE js.journey_step_id = jsi.journey_step_id
  AND sj.service_journey_id = js.service_journey_id
  AND jt.template_item_id = jsi.template_item_id
  AND js.step_no = 9
  AND jt.item_label = '하나케어 앱 사용 기록'
  AND jt.deleted_at IS NULL
  AND jsi.is_checked = FALSE
  AND sj.deleted_at IS NULL
  AND EXISTS (SELECT 1
              FROM journey_step s8
                       INNER JOIN journey_step_item t8
                                  ON t8.journey_step_id = s8.journey_step_id
                       INNER JOIN journey_checklist_item_template j8
                                  ON j8.template_item_id = t8.template_item_id
              WHERE s8.service_journey_id = sj.service_journey_id
                AND s8.step_no = 8
                AND j8.item_label = '하나케어(본인/보호자) 앱 활성화 및 Trial(EMA, 첫 착용 가이드) 인증'
                AND j8.deleted_at IS NULL
                AND t8.is_checked = TRUE)
  AND EXISTS (SELECT 1
              FROM mo_app_code mac
              WHERE mac.customer_id = sj.customer_id);

-- 3b) backfill: EMA 3행을 「하나케어 앱 사용 기록」 상태에 맞춘다
UPDATE journey_step_item e
SET is_checked = x.is_checked,
    checked_by = CASE WHEN x.is_checked THEN 'AUTO' ELSE NULL END,
    checked_at = CASE WHEN x.is_checked THEN NOW() ELSE NULL END,
    updated_at = NOW()
FROM journey_step js_e,
     journey_checklist_item_template te,
     journey_step js_x,
     journey_step_item x,
     journey_checklist_item_template tx
WHERE js_e.journey_step_id = e.journey_step_id
  AND te.template_item_id = e.template_item_id
  AND te.rule_type = 'HANACARE_APP_USAGE_RECORD_SYNC'
  AND te.deleted_at IS NULL
  AND js_x.service_journey_id = js_e.service_journey_id
  AND js_x.step_no = 9
  AND x.journey_step_id = js_x.journey_step_id
  AND tx.template_item_id = x.template_item_id
  AND tx.step_no = 9
  AND tx.item_label = '하나케어 앱 사용 기록'
  AND tx.deleted_at IS NULL
  AND e.is_checked IS DISTINCT FROM x.is_checked;

-- 5) 백업 테이블 정리: 이 마이그레이션 안에서 백업을 DROP 한다
DROP TABLE IF EXISTS journey_step_item_hanacare_sync_bak;
