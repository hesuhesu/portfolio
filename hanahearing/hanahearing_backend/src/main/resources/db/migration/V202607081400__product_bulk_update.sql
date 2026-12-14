-- =============================================================================
-- 상품 가격·프로모션 일괄적용 작업 테이블 (본부 전용)
-- - 작업 헤더 / 변경 필드 / 대상 상품 / 변경 이력 4종
-- - 예약 실행은 후속 ProductBulkUpdateScheduler (1분 폴링)
-- =============================================================================

CREATE TABLE product_bulk_update (
    product_bulk_update_id BIGSERIAL PRIMARY KEY,
    execution_mode         VARCHAR(20)  NOT NULL,
    scheduled_at           TIMESTAMP,
    status                 VARCHAR(20)  NOT NULL DEFAULT 'PENDING',
    requested_by_user_id   BIGINT       NOT NULL
        REFERENCES "user" (user_id),
    total_count            INTEGER      NOT NULL DEFAULT 0,
    success_count          INTEGER      NOT NULL DEFAULT 0,
    fail_count             INTEGER      NOT NULL DEFAULT 0,
    skip_count             INTEGER      NOT NULL DEFAULT 0,
    started_at             TIMESTAMP,
    completed_at           TIMESTAMP,
    description            VARCHAR(500),
    summary_message        TEXT,
    created_at             TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at             TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT ck_product_bulk_update_execution_mode
        CHECK (execution_mode IN ('IMMEDIATE', 'SCHEDULED')),
    CONSTRAINT ck_product_bulk_update_status
        CHECK (status IN (
            'PENDING',
            'PROCESSING',
            'COMPLETED',
            'PARTIAL',
            'FAILED',
            'CANCELLED'
        )),
    CONSTRAINT ck_product_bulk_update_scheduled_at
        CHECK (
            execution_mode = 'IMMEDIATE'
            OR (execution_mode = 'SCHEDULED' AND scheduled_at IS NOT NULL)
        ),
    CONSTRAINT ck_product_bulk_update_total_count
        CHECK (total_count >= 0),
    CONSTRAINT ck_product_bulk_update_success_count
        CHECK (success_count >= 0),
    CONSTRAINT ck_product_bulk_update_fail_count
        CHECK (fail_count >= 0),
    CONSTRAINT ck_product_bulk_update_skip_count
        CHECK (skip_count >= 0)
);

CREATE INDEX ix_product_bulk_update_status_scheduled
    ON product_bulk_update (status, scheduled_at);

CREATE INDEX ix_product_bulk_update_requested_by
    ON product_bulk_update (requested_by_user_id, created_at DESC);

COMMENT ON TABLE product_bulk_update IS
    '상품 가격·프로모션 일괄적용 작업 헤더 (1건 = 1행)';

COMMENT ON COLUMN product_bulk_update.product_bulk_update_id IS
    '일괄적용 작업 ID (PK)';

COMMENT ON COLUMN product_bulk_update.execution_mode IS
    '실행 모드: IMMEDIATE(즉시적용), SCHEDULED(예약적용)';

COMMENT ON COLUMN product_bulk_update.scheduled_at IS
    '예약 적용 일시. SCHEDULED일 때 필수';

COMMENT ON COLUMN product_bulk_update.status IS
    '작업 상태: PENDING→PROCESSING→COMPLETED/PARTIAL/FAILED, 취소 시 CANCELLED';

COMMENT ON COLUMN product_bulk_update.requested_by_user_id IS
    '요청자(본부 계정). FK → user(user_id)';

COMMENT ON COLUMN product_bulk_update.total_count IS
    '등록된 대상 상품 수';

COMMENT ON COLUMN product_bulk_update.success_count IS
    'product UPDATE 성공 건수';

COMMENT ON COLUMN product_bulk_update.fail_count IS
    'UPDATE 실패 건수';

COMMENT ON COLUMN product_bulk_update.skip_count IS
    '삭제·미존재 등으로 스킵된 건수';

COMMENT ON COLUMN product_bulk_update.started_at IS
    '실제 적용 시작 시각';

COMMENT ON COLUMN product_bulk_update.completed_at IS
    '전체 대상 처리 종료 시각';

COMMENT ON COLUMN product_bulk_update.description IS
    '사용자 입력 작업 설명 (등록 시 작성)';

COMMENT ON COLUMN product_bulk_update.summary_message IS
    '작업 수행 후 코드 생성 요약 메시지 (예: 성공 48 / 실패 2)';

COMMENT ON COLUMN product_bulk_update.created_at IS
    '작업 등록 시각';

COMMENT ON COLUMN product_bulk_update.updated_at IS
    '상태·집계 갱신 시각';


CREATE TABLE product_bulk_update_field (
    product_bulk_update_field_id BIGSERIAL PRIMARY KEY,
    product_bulk_update_id       BIGINT       NOT NULL
        REFERENCES product_bulk_update (product_bulk_update_id) ON DELETE CASCADE,
    field_key                    VARCHAR(50)  NOT NULL,
    field_value                  TEXT         NOT NULL,
    value_type                   VARCHAR(20)  NOT NULL,
    CONSTRAINT uk_product_bulk_update_field_job_key
        UNIQUE (product_bulk_update_id, field_key),
    CONSTRAINT ck_product_bulk_update_field_value_type
        CHECK (value_type IN ('BOOLEAN', 'BIGINT', 'DATE'))
);

COMMENT ON TABLE product_bulk_update_field IS
    '일괄적용 작업별 변경 필드·값 (작업당 field_key 1회)';

COMMENT ON COLUMN product_bulk_update_field.product_bulk_update_field_id IS
    '변경 필드 행 ID (PK)';

COMMENT ON COLUMN product_bulk_update_field.product_bulk_update_id IS
    '소속 작업 FK';

COMMENT ON COLUMN product_bulk_update_field.field_key IS
    'product 컬럼명 (화이트리스트 14개, 서비스 검증)';

COMMENT ON COLUMN product_bulk_update_field.field_value IS
    '적용할 값 (문자열 직렬화)';

COMMENT ON COLUMN product_bulk_update_field.value_type IS
    '파싱용 타입: BOOLEAN, BIGINT, DATE';


CREATE TABLE product_bulk_update_target (
    product_bulk_update_target_id BIGSERIAL PRIMARY KEY,
    product_bulk_update_id        BIGINT       NOT NULL
        REFERENCES product_bulk_update (product_bulk_update_id) ON DELETE CASCADE,
    product_id                    BIGINT       NOT NULL
        REFERENCES product (product_id),
    product_code                  VARCHAR(50),
    product_name                  VARCHAR(200),
    status                        VARCHAR(20)  NOT NULL DEFAULT 'PENDING',
    error_code                    VARCHAR(30),
    error_message                 TEXT,
    applied_at                    TIMESTAMP,
    CONSTRAINT uk_product_bulk_update_target_job_product
        UNIQUE (product_bulk_update_id, product_id),
    CONSTRAINT ck_product_bulk_update_target_status
        CHECK (status IN ('PENDING', 'SUCCESS', 'FAILED', 'SKIPPED'))
);

CREATE INDEX ix_product_bulk_update_target_product
    ON product_bulk_update_target (product_id);

COMMENT ON TABLE product_bulk_update_target IS
    '일괄적용 대상 상품 (상품별 성공/실패 집계 단위)';

COMMENT ON COLUMN product_bulk_update_target.product_bulk_update_target_id IS
    '대상 상품 행 ID (PK)';

COMMENT ON COLUMN product_bulk_update_target.product_bulk_update_id IS
    '소속 작업 FK';

COMMENT ON COLUMN product_bulk_update_target.product_id IS
    '적용 대상 product FK';

COMMENT ON COLUMN product_bulk_update_target.product_code IS
    '등록 시점 상품코드 스냅샷';

COMMENT ON COLUMN product_bulk_update_target.product_name IS
    '등록 시점 상품명 스냅샷';

COMMENT ON COLUMN product_bulk_update_target.status IS
    '상품 단위 처리 상태: PENDING/SUCCESS/FAILED/SKIPPED';

COMMENT ON COLUMN product_bulk_update_target.error_code IS
    '실패 코드 (예: PRODUCT_NOT_FOUND)';

COMMENT ON COLUMN product_bulk_update_target.error_message IS
    '상품 단위 실패 사유';

COMMENT ON COLUMN product_bulk_update_target.applied_at IS
    '해당 상품 UPDATE 완료 시각';


CREATE TABLE product_bulk_update_change_log (
    product_bulk_update_change_log_id BIGSERIAL PRIMARY KEY,
    product_bulk_update_id            BIGINT       NOT NULL
        REFERENCES product_bulk_update (product_bulk_update_id) ON DELETE CASCADE,
    product_bulk_update_target_id     BIGINT
        REFERENCES product_bulk_update_target (product_bulk_update_target_id) ON DELETE SET NULL,
    product_id                        BIGINT       NOT NULL
        REFERENCES product (product_id),
    field_key                         VARCHAR(50)  NOT NULL,
    before_value                      TEXT,
    after_value                       TEXT         NOT NULL,
    created_at                        TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX ix_product_bulk_update_change_log_product
    ON product_bulk_update_change_log (product_id, created_at DESC);

CREATE INDEX ix_product_bulk_update_change_log_job
    ON product_bulk_update_change_log (product_bulk_update_id, product_id);

COMMENT ON TABLE product_bulk_update_change_log IS
    '상품·필드별 변경 이력 (실제 product UPDATE 성공 시 적재, UI 추후)';

COMMENT ON COLUMN product_bulk_update_change_log.product_bulk_update_change_log_id IS
    '변경 이력 ID (PK)';

COMMENT ON COLUMN product_bulk_update_change_log.product_bulk_update_id IS
    '소속 작업 FK';

COMMENT ON COLUMN product_bulk_update_change_log.product_bulk_update_target_id IS
    '대상 행 FK (선택, 상품 단위 조회용)';

COMMENT ON COLUMN product_bulk_update_change_log.product_id IS
    '변경된 상품 FK';

COMMENT ON COLUMN product_bulk_update_change_log.field_key IS
    '변경된 product 컬럼명';

COMMENT ON COLUMN product_bulk_update_change_log.before_value IS
    '변경 전 값';

COMMENT ON COLUMN product_bulk_update_change_log.after_value IS
    '변경 후 값';

COMMENT ON COLUMN product_bulk_update_change_log.created_at IS
    '이력 기록 시각';
