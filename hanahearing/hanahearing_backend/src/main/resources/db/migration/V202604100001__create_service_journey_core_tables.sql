-- =============================================================================
-- Service Journey 코어 DDL (ALTER/UPDATE 없음 — 제약은 CREATE TABLE 인라인)
-- - 고객 포커스, 여정 헤더(sale·experience 동시 보유 가능 — XOR 제약 없음), 스텝·템플릿·아이템·첨부
-- - journey_step: step_memo + force_complete_reason(강제완료 사유)
-- - 템플릿: rule_type(NOT NULL) + rule_param_int (rule_json 없음)
-- - service_journey_file: CommonFileMapper /hanahearingFile/service_journey/{key} (첨부 메타 백필)
-- =============================================================================

CREATE TABLE customer_journey_focus (
    customer_id BIGINT PRIMARY KEY
        REFERENCES customer (customer_id),
    focus_experience_id BIGINT
        REFERENCES experience (experience_id),
    focus_sale_id BIGINT
        REFERENCES sale (sale_id),
    updated_by BIGINT,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

COMMENT ON COLUMN customer_journey_focus.focus_experience_id IS '체험 대표 카드(experience_id)';
COMMENT ON COLUMN customer_journey_focus.focus_sale_id IS '판매 대표 카드(sale_id)';

CREATE TABLE service_journey (
    service_journey_id BIGSERIAL PRIMARY KEY,
    customer_id BIGINT NOT NULL
        REFERENCES customer (customer_id),
    sale_id BIGINT
        REFERENCES sale (sale_id),
    experience_id BIGINT
        REFERENCES experience (experience_id),
    current_step_no SMALLINT NOT NULL DEFAULT 1,
    completed_at TIMESTAMP,
    deleted_at TIMESTAMP,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT ck_service_journey_current_step_no
        CHECK (current_step_no BETWEEN 1 AND 12)
);

CREATE UNIQUE INDEX ux_service_journey_active_sale
    ON service_journey (customer_id, sale_id)
    WHERE deleted_at IS NULL AND sale_id IS NOT NULL;

CREATE UNIQUE INDEX ux_service_journey_active_experience
    ON service_journey (customer_id, experience_id)
    WHERE deleted_at IS NULL AND experience_id IS NOT NULL;

CREATE UNIQUE INDEX ux_service_journey_active_common
    ON service_journey (customer_id)
    WHERE deleted_at IS NULL
      AND sale_id IS NULL
      AND experience_id IS NULL;

CREATE INDEX ix_service_journey_customer
    ON service_journey (customer_id);

CREATE TABLE journey_step (
    journey_step_id BIGSERIAL PRIMARY KEY,
    service_journey_id BIGINT NOT NULL
        REFERENCES service_journey (service_journey_id) ON DELETE CASCADE,
    step_no INTEGER NOT NULL,
    context_type VARCHAR(20) NOT NULL,
    context_id BIGINT,
    scheduled_date DATE,
    step_memo TEXT,
    force_complete_reason TEXT,
    completed_at TIMESTAMP,
    started_at TIMESTAMP,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT ck_journey_step_step_no
        CHECK (step_no BETWEEN 1 AND 12),
    CONSTRAINT ck_journey_step_context_type
        CHECK (context_type IN ('COMMON', 'EXPERIENCE', 'SALE'))
);

CREATE UNIQUE INDEX ux_journey_step_step_no
    ON journey_step (service_journey_id, step_no);

CREATE INDEX ix_journey_step_context
    ON journey_step (context_type, context_id);

COMMENT ON COLUMN journey_step.started_at IS '스텝 진입 시각(현재 스텝으로 전진된 시점)';

COMMENT ON COLUMN journey_step.force_complete_reason IS '체크리스트 미충족 상태에서 스텝 강제 완료 처리 시 사유';

CREATE TABLE journey_checklist_item_template (
    template_item_id BIGSERIAL PRIMARY KEY,
    step_no INTEGER NOT NULL,
    item_label VARCHAR(255) NOT NULL,
    required_yn BOOLEAN NOT NULL DEFAULT FALSE,
    allow_manual_yn BOOLEAN NOT NULL DEFAULT TRUE,
    points INTEGER NOT NULL DEFAULT 3,
    rule_type VARCHAR(64) NOT NULL,
    rule_param_int INTEGER,
    sort_order INTEGER NOT NULL DEFAULT 0,
    deleted_at TIMESTAMP,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT ck_journey_checklist_template_step_no
        CHECK (step_no BETWEEN 1 AND 12),
    CONSTRAINT uk_journey_checklist_item_template_step_label
        UNIQUE (step_no, item_label)
);

CREATE INDEX ix_journey_checklist_template_step
    ON journey_checklist_item_template (step_no, sort_order)
    WHERE deleted_at IS NULL;

COMMENT ON COLUMN journey_checklist_item_template.rule_type IS
    'AUTO reconcile 규칙 식별자 — ServiceJourneyAutoRuleEvaluator 와 동일 문자열';
COMMENT ON COLUMN journey_checklist_item_template.rule_param_int IS
    '타입별 정수: FILE_MIN_COUNT=min, MONTHS_FROM_SALE=months, WRS/SRS threshold 등';

CREATE TABLE journey_step_item (
    journey_step_item_id BIGSERIAL PRIMARY KEY,
    journey_step_id BIGINT NOT NULL
        REFERENCES journey_step (journey_step_id) ON DELETE CASCADE,
    template_item_id BIGINT NOT NULL
        REFERENCES journey_checklist_item_template (template_item_id),
    is_checked BOOLEAN NOT NULL DEFAULT FALSE,
    checked_by VARCHAR(20),
    checked_at TIMESTAMP,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT ck_journey_step_item_checked_by
        CHECK (checked_by IS NULL OR checked_by IN ('USER', 'AUTO'))
);

CREATE UNIQUE INDEX ux_journey_step_item_unique
    ON journey_step_item (journey_step_id, template_item_id);

CREATE TABLE journey_step_attachment (
    attachment_id BIGSERIAL PRIMARY KEY,
    journey_step_id BIGINT NOT NULL
        REFERENCES journey_step (journey_step_id) ON DELETE CASCADE,
    template_item_id BIGINT NOT NULL
        REFERENCES journey_checklist_item_template (template_item_id),
    file_key VARCHAR(500) NOT NULL,
    file_url VARCHAR(500),
    original_filename VARCHAR(255),
    file_size BIGINT,
    deleted_at TIMESTAMP,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX ix_journey_step_attachment_step_template
    ON journey_step_attachment (journey_step_id, template_item_id)
    WHERE deleted_at IS NULL;

-- CommonFileMapper: GET ${domain}_file / hanahearingFile/service_journey/{key} 와 동일 패턴
CREATE TABLE service_journey_file (
    file_key       VARCHAR(500) PRIMARY KEY,
    file_url       VARCHAR(500) NOT NULL,
    -- CommonFiles.fileOrgName ↔ mapUnderscoreToCamelCase (file_orgname 단일 언더는 깨짐 방지)
    file_org_name  VARCHAR(255) NOT NULL
);

COMMENT ON TABLE service_journey_file IS '서비스여정 첨부 — journey_step_attachment 메타와 동기화(CommonFileMapper service_journey_file)';
