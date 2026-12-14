-- pending 목록 정렬: call_started_at DESC (updated_at 과 무관하게 최신 통화가 먼저)
-- testuserSTORE JWT franchiseIds(4,8,1,9999) 중 franchise_id=4 사용

INSERT INTO call_ai_classification_request (
    franchise_id,
    dbid,
    call_started_at,
    call_ended_at,
    customer_resolution_status,
    gpt_status,
    review_status,
    created_at,
    updated_at
) VALUES (
    4,
    'sort-test-older',
    TIMESTAMP '2026-01-01 10:00:00',
    TIMESTAMP '2026-01-01 10:05:00',
    'NEW_CUSTOMER_REQUIRED',
    'PENDING_REVIEW',
    'PENDING_REVIEW',
    TIMESTAMP '2026-01-01 10:06:00',
    TIMESTAMP '2026-06-10 23:59:00'
), (
    4,
    'sort-test-newer',
    TIMESTAMP '2026-06-01 14:00:00',
    TIMESTAMP '2026-06-01 14:10:00',
    'NEW_CUSTOMER_REQUIRED',
    'PENDING_REVIEW',
    'PENDING_REVIEW',
    TIMESTAMP '2026-06-01 14:11:00',
    TIMESTAMP '2026-01-02 08:00:00'
);

INSERT INTO call_ai_classification_result (
    request_id,
    dbid,
    is_reservation,
    is_consultation,
    classification_reason,
    reservation_draft_json,
    consultation_draft_json,
    review_status
) VALUES (
    (SELECT call_ai_classification_request_id FROM call_ai_classification_request WHERE dbid = 'sort-test-older'),
    'sort-test-older',
    0,
    1,
    'sort-test older call',
    '{}',
    '{}',
    'PENDING_REVIEW'
), (
    (SELECT call_ai_classification_request_id FROM call_ai_classification_request WHERE dbid = 'sort-test-newer'),
    'sort-test-newer',
    0,
    1,
    'sort-test newer call',
    '{}',
    '{}',
    'PENDING_REVIEW'
);
