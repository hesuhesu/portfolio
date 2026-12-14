-- =============================================================================
-- Service Journey: 스텝별 7일 수정창 + 본부 롤백 요청/승인
-- - journey_step.hq_edit_unlocked_at: 본부 승인 후 해당 스텝만 재편집 허용(이후 스텝 유지)
-- - service_journey_rollback_request: 가맹 요청 → 본부 승인/거절
-- 상수 7일은 애플리케이션(ServiceJourneyStepEditPolicy)에서 관리
-- =============================================================================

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
