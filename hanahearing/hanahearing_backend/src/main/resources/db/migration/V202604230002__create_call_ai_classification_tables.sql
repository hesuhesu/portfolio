-- =============================================================================
-- callManager 통화 녹음/전사 AI 분류용 테이블
-- - 기존 reserve / consultation / customer_consult ALTER 없음
-- - 파일 조회는 CommonFileMapper /hanahearingFile/{domain}/{key} 패턴을 따르므로
--   call_recording_file, call_transcript_file 를 별도 생성
-- - GPT 응답은 최종 저장 DTO가 아니라 pending 검토용 초안(JSONB)으로 저장
-- - 파일 메타 row에는 request/customer/dbid와 confirm 후 reserve/consultation FK를 함께 저장
-- =============================================================================

CREATE TABLE call_ai_classification_request (
    call_ai_classification_request_id BIGSERIAL PRIMARY KEY,
    customer_id BIGINT
        REFERENCES customer (customer_id),
    franchise_id BIGINT NOT NULL
        REFERENCES franchise (franchise_id),
    dbid VARCHAR(100) NOT NULL,
    call_id VARCHAR(100),
    record_id VARCHAR(100),
    caller VARCHAR(50),
    callee VARCHAR(50),
    matched_phone_number VARCHAR(30),
    customer_resolution_status VARCHAR(40) NOT NULL DEFAULT 'NEW_CUSTOMER_REQUIRED',
    audio_file_domain VARCHAR(100) NOT NULL DEFAULT 'call_recording',
    audio_file_key VARCHAR(500),
    audio_uploaded_at TIMESTAMP,
    transcript_file_domain VARCHAR(100) NOT NULL DEFAULT 'call_transcript',
    transcript_file_key VARCHAR(500),
    transcript_uploaded_at TIMESTAMP,
    gpt_status VARCHAR(30) NOT NULL DEFAULT 'WAITING_FILES',
    gpt_requested_at TIMESTAMP,
    gpt_completed_at TIMESTAMP,
    review_status VARCHAR(30) NOT NULL DEFAULT 'WAITING_FILES',
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT uk_call_ai_classification_request_dbid
        UNIQUE (dbid),
    CONSTRAINT ck_call_ai_classification_request_gpt_status
        CHECK (gpt_status IN (
            'WAITING_FILES',
            'READY_FOR_CLASSIFICATION',
            'CLASSIFYING',
            'PENDING_REVIEW',
            'CONFIRMED',
            'REJECTED',
            'FAILED'
        )),
    CONSTRAINT ck_call_ai_classification_request_review_status
        CHECK (review_status IN (
            'WAITING_FILES',
            'WAITING_CUSTOMER_RESOLUTION',
            'PENDING_REVIEW',
            'CONFIRMED',
            'REJECTED',
            'FAILED',
            'NO_ACTION_REQUIRED'
        )),
    CONSTRAINT ck_call_ai_classification_request_customer_resolution_status
        CHECK (customer_resolution_status IN (
            'RESOLVED',
            'CANDIDATE_SELECTION_REQUIRED',
            'NEW_CUSTOMER_REQUIRED'
        ))
);

CREATE INDEX ix_call_ai_classification_request_customer
    ON call_ai_classification_request (customer_id, created_at DESC);

CREATE INDEX ix_call_ai_classification_request_franchise
    ON call_ai_classification_request (franchise_id, created_at DESC);

CREATE INDEX ix_call_ai_classification_request_status
    ON call_ai_classification_request (gpt_status, review_status, created_at DESC);

CREATE INDEX ix_call_ai_classification_request_resolution_status
    ON call_ai_classification_request (customer_resolution_status, updated_at DESC);

COMMENT ON TABLE call_ai_classification_request IS
    '통화 업로드 집계와 GPT 실행 상태를 관리하는 헤더';

COMMENT ON COLUMN call_ai_classification_request.audio_file_domain IS
    'CommonFile 조회 domain. 기본값 call_recording';

COMMENT ON COLUMN call_ai_classification_request.transcript_file_domain IS
    'CommonFile 조회 domain. 기본값 call_transcript';

CREATE TABLE call_recording_file (
    file_key      VARCHAR(500) PRIMARY KEY,
    file_url      VARCHAR(500) NOT NULL,
    file_org_name VARCHAR(255) NOT NULL,
    customer_id BIGINT
        REFERENCES customer (customer_id),
    dbid VARCHAR(100),
    request_id BIGINT
        REFERENCES call_ai_classification_request (call_ai_classification_request_id),
    reserve_id BIGINT
        REFERENCES reserve (reserve_id),
    consultation_id BIGINT
        REFERENCES consultation (consultation_id),
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

COMMENT ON TABLE call_recording_file IS
    'callManager 업로드 녹음 파일 메타. CommonFileMapper /hanahearingFile/call_recording/{key} 조회용';

CREATE TABLE call_transcript_file (
    file_key      VARCHAR(500) PRIMARY KEY,
    file_url      VARCHAR(500) NOT NULL,
    file_org_name VARCHAR(255) NOT NULL,
    customer_id BIGINT
        REFERENCES customer (customer_id),
    dbid VARCHAR(100),
    request_id BIGINT
        REFERENCES call_ai_classification_request (call_ai_classification_request_id),
    reserve_id BIGINT
        REFERENCES reserve (reserve_id),
    consultation_id BIGINT
        REFERENCES consultation (consultation_id),
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

COMMENT ON TABLE call_transcript_file IS
    'callManager 업로드 전사 파일 메타. CommonFileMapper /hanahearingFile/call_transcript/{key} 조회용';

CREATE TABLE call_ai_classification_result (
    call_ai_classification_result_id BIGSERIAL PRIMARY KEY,
    request_id BIGINT NOT NULL
        REFERENCES call_ai_classification_request (call_ai_classification_request_id) ON DELETE CASCADE,
    customer_id BIGINT
        REFERENCES customer (customer_id),
    dbid VARCHAR(100) NOT NULL,
    is_reservation SMALLINT NOT NULL DEFAULT 0,
    is_consultation SMALLINT NOT NULL DEFAULT 0,
    classification_reason TEXT NOT NULL,
    gpt_model VARCHAR(100),
    prompt_version VARCHAR(100),
    raw_response_json JSONB,
    reservation_draft_json JSONB NOT NULL,
    consultation_draft_json JSONB NOT NULL,
    review_status VARCHAR(30) NOT NULL DEFAULT 'PENDING_REVIEW',
    confirmed_reserve_id BIGINT
        REFERENCES reserve (reserve_id),
    confirmed_consultation_id BIGINT
        REFERENCES consultation (consultation_id),
    rejected_reason TEXT,
    failure_code VARCHAR(100),
    failure_message TEXT,
    retry_count INTEGER NOT NULL DEFAULT 0,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT uk_call_ai_classification_result_request
        UNIQUE (request_id),
    CONSTRAINT ck_call_ai_classification_result_is_reservation
        CHECK (is_reservation IN (0, 1)),
    CONSTRAINT ck_call_ai_classification_result_is_consultation
        CHECK (is_consultation IN (0, 1)),
    CONSTRAINT ck_call_ai_classification_result_review_status
        CHECK (review_status IN (
            'WAITING_FILES',
            'WAITING_CUSTOMER_RESOLUTION',
            'PENDING_REVIEW',
            'CONFIRMED',
            'REJECTED',
            'FAILED',
            'NO_ACTION_REQUIRED'
        )),
    CONSTRAINT ck_call_ai_classification_result_retry_count
        CHECK (retry_count >= 0)
);

CREATE INDEX ix_call_ai_classification_result_customer
    ON call_ai_classification_result (customer_id, review_status, created_at DESC);

CREATE INDEX ix_call_ai_classification_result_dbid
    ON call_ai_classification_result (dbid);

CREATE INDEX ix_call_ai_classification_result_pending
    ON call_ai_classification_result (review_status, created_at DESC);

COMMENT ON TABLE call_ai_classification_result IS
    'GPT raw 응답, 검토용 draft JSON, confirm 결과를 저장하는 상세';

COMMENT ON COLUMN call_ai_classification_result.reservation_draft_json IS
    '검토용 reserve 초안 JSON. InsertReserveReq 완성본이 아님';

COMMENT ON COLUMN call_ai_classification_result.consultation_draft_json IS
    '검토용 consultation 초안 JSON. InsertConsultationReq 완성본이 아님';

CREATE INDEX ix_call_recording_file_customer
    ON call_recording_file (customer_id, created_at DESC);

CREATE INDEX ix_call_recording_file_dbid
    ON call_recording_file (dbid);

CREATE INDEX ix_call_recording_file_reserve
    ON call_recording_file (reserve_id);

CREATE INDEX ix_call_recording_file_consultation
    ON call_recording_file (consultation_id);

CREATE INDEX ix_call_transcript_file_customer
    ON call_transcript_file (customer_id, created_at DESC);

CREATE INDEX ix_call_transcript_file_dbid
    ON call_transcript_file (dbid);

CREATE INDEX ix_call_transcript_file_reserve
    ON call_transcript_file (reserve_id);

CREATE INDEX ix_call_transcript_file_consultation
    ON call_transcript_file (consultation_id);

COMMENT ON COLUMN call_recording_file.request_id IS
    'pending/request 단계 추적용 FK. confirm 후 reserve/consultation FK도 함께 유지';

COMMENT ON COLUMN call_transcript_file.request_id IS
    'pending/request 단계 추적용 FK. confirm 후 reserve/consultation FK도 함께 유지';
