-- =============================================================================
-- ops_deploy_hesuhesu_service_journey_202610_safe.sql
--
-- Purpose:
--   Manual ops script with ONLY migrations authored by hesuhesu (zndwk0728)
--   on develop. Does NOT include joesunik / hyeok Flyway files.
--
-- Author commits / Flyway sources (in order):
--   b4de9b06f  V202610260001  service_journey_step_edit_window_rollback
--   361d2e75f  V202610270001  step9_ema_listening_auto_check
--   8887974c7  V202610271200  step7_experience_start_customer_wide
--   a4090f999  V202610291100  step9_hanacare_app_usage_record_optional
--   bb5ede507  V202610301200  journey_step_context_unify_common
--
-- NOT included (other authors — do not mix):
--   joesunik: cross_experience, step8/9 moves, FF auto, hanacare sync,
--             OTP required_off, step6 rename / remove cross type, etc.
--   hyeok: audiogram nullable, step3/4/11/12 checklist, AI evaluation DDL, etc.
--
-- How to run:
--   psql / DBeaver — execute this file once (re-run safe / idempotent).
--   Does NOT update flyway_schema_history.
--
-- Prerequisites: V202604* core journey tables + checklist templates exist.
-- =============================================================================

-- -----------------------------------------------------------------------------
-- 1) V202610260001 — HQ unlock + rollback request (hesuhesu)
-- -----------------------------------------------------------------------------
ALTER TABLE journey_step
    ADD COLUMN IF NOT EXISTS hq_edit_unlocked_at TIMESTAMP NULL;

COMMENT ON COLUMN journey_step.hq_edit_unlocked_at IS
    'HQ rollback unlock timestamp; cleared when the unlocked step is re-completed';

CREATE TABLE IF NOT EXISTS service_journey_rollback_request (
    rollback_request_id BIGSERIAL PRIMARY KEY,
    service_journey_id BIGINT NOT NULL
        REFERENCES service_journey (service_journey_id),
    journey_step_id BIGINT NOT NULL
        REFERENCES journey_step (journey_step_id),
    customer_id BIGINT NOT NULL
        REFERENCES customer (customer_id),
    franchise_id BIGINT,
    step_no SMALLINT NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'PENDING',
    request_reason TEXT,
    requested_by BIGINT NOT NULL,
    requested_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    reviewed_by BIGINT,
    reviewed_at TIMESTAMP,
    review_memo TEXT,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT ck_sj_rollback_status
        CHECK (status IN ('PENDING', 'APPROVED', 'REJECTED', 'CANCELLED')),
    CONSTRAINT ck_sj_rollback_step_no
        CHECK (step_no BETWEEN 1 AND 12)
);

CREATE UNIQUE INDEX IF NOT EXISTS ux_sj_rollback_pending_step
    ON service_journey_rollback_request (journey_step_id)
    WHERE status = 'PENDING';

CREATE INDEX IF NOT EXISTS ix_sj_rollback_status_requested
    ON service_journey_rollback_request (status, requested_at DESC);

CREATE INDEX IF NOT EXISTS ix_sj_rollback_customer
    ON service_journey_rollback_request (customer_id, requested_at DESC);

CREATE INDEX IF NOT EXISTS ix_sj_rollback_franchise
    ON service_journey_rollback_request (franchise_id, status, requested_at DESC);

COMMENT ON TABLE service_journey_rollback_request IS
    'Franchise request to re-edit a journey step after the 7-day window; HQ approves/rejects';
COMMENT ON COLUMN service_journey_rollback_request.status IS
    'PENDING | APPROVED | REJECTED | CANCELLED';
COMMENT ON COLUMN service_journey_rollback_request.franchise_id IS
    'Denormalized franchise for HQ list filters';

-- -----------------------------------------------------------------------------
-- 2) V202610270001 — step9 EMA listening auto check (hesuhesu)
--    NOTE: later develop commits by others soft-delete/rename some labels.
--    UPDATEs are label-scoped and no-op if rows already differ / deleted.
-- -----------------------------------------------------------------------------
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

-- -----------------------------------------------------------------------------
-- 3) V202610271200 — step7 experience start + payment AUTO (hesuhesu)
-- -----------------------------------------------------------------------------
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

-- -----------------------------------------------------------------------------
-- 4) V202610291100 — step9 hanacare app usage record optional (hesuhesu)
-- -----------------------------------------------------------------------------
UPDATE journey_checklist_item_template
SET required_yn = FALSE,
    updated_at = NOW()
WHERE step_no = 9
  AND item_label IN (
                     '하나케어 앱 사용 기록',
                     '하나케어(본인/보호자) 앱 첫 청취 기록'
    )
  AND deleted_at IS NULL
  AND required_yn IS DISTINCT FROM FALSE;

-- -----------------------------------------------------------------------------
-- 5) V202610301200 — journey_step context unify COMMON (hesuhesu)
-- -----------------------------------------------------------------------------
UPDATE journey_step
SET context_type = 'COMMON',
    context_id = NULL,
    updated_at = NOW()
WHERE context_type IS DISTINCT FROM 'COMMON'
   OR context_id IS NOT NULL;

ALTER TABLE journey_step
    DROP CONSTRAINT IF EXISTS ck_journey_step_context_type;

ALTER TABLE journey_step
    ADD CONSTRAINT ck_journey_step_context_type
        CHECK (context_type = 'COMMON');

COMMENT ON COLUMN journey_step.context_type IS
    'Step context — COMMON only since 2026-10 (legacy SALE/EXPERIENCE removed)';
COMMENT ON COLUMN journey_step.context_id IS
    'Unused (NULL). Payment/experience rules use customer-level existsAny / header anchors';
