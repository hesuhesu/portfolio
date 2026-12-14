-- =============================================================================
-- 통화 AI pending UI(도크·모달) 로컬 검증용 SQL (PostgreSQL)
-- 실행: psql 또는 DBeaver 등에서 로컬 DB에 붙여 실행. 운영 DB에는 적용하지 않는다.
-- =============================================================================
--
-- [UI 플로우 체크리스트 — ui-flow]
-- 1) 프론트·백엔드 기동, axios base URL이 백엔드와 일치하는지 확인
-- 2) 브라우저 로그인 후 localStorage 키 hanahearing_accessToken 존재 확인
-- 3) App 하위(Outlet 있는 화면) 진입 → 우하단 "통화 AI 검토" 카드 노출 확인
-- 4) 카드 "열기" → 항목 클릭 → "통화 AI 검토" XL 모달
-- 5) 모달에서 분류 사유·예약/상담 폼이 채워지면 상세 API 정상( result + draft JSON )
--
-- [JWT franchiseIds]
-- 로그인 시 발급되는 JWT의 franchiseIds 클레임은 쉼표 구분 정수 목록이며,
-- JwtAuthenticationFilter 가 User.franchiseIds 로 파싱한다.
-- DB 상 매핑은 user_franchise(user_id, franchise_id) 테이블과 일치해야 한다.
-- =============================================================================

-- ---------------------------------------------------------------------------
-- 1) pending 목록에 나올 수 있는 요청만 조회 (백엔드 selectPendingList와 동일 조건의 일부)
-- ---------------------------------------------------------------------------
SELECT
    r.call_ai_classification_request_id AS request_id,
    r.franchise_id,
    r.review_status,
    r.gpt_status,
    r.customer_resolution_status,
    r.customer_id,
    r.call_started_at,
    r.created_at,
    r.updated_at,
    EXISTS (
        SELECT 1
        FROM call_ai_classification_result x
        WHERE x.request_id = r.call_ai_classification_request_id
    ) AS has_result_row
FROM call_ai_classification_request r
WHERE r.review_status IN ('WAITING_CUSTOMER_RESOLUTION', 'PENDING_REVIEW')
ORDER BY r.call_started_at DESC NULLS LAST,
         r.created_at DESC,
         r.call_ai_classification_request_id DESC;

-- ---------------------------------------------------------------------------
-- 2) 특정 request_id 에 대해 request + result 한 번에 확인 (아래 숫자만 바꿔서 실행)
-- ---------------------------------------------------------------------------
-- \set rid 11
SELECT
    r.call_ai_classification_request_id,
    r.franchise_id,
    r.review_status,
    r.gpt_status,
    rs.call_ai_classification_result_id,
    rs.is_reservation,
    rs.is_consultation,
    LENGTH(rs.reservation_draft_json::text) > 2 AS reservation_json_nonempty,
    LENGTH(rs.consultation_draft_json::text) > 2 AS consultation_json_nonempty
FROM call_ai_classification_request r
LEFT JOIN call_ai_classification_result rs
    ON rs.request_id = r.call_ai_classification_request_id
WHERE r.call_ai_classification_request_id = 11;

-- ---------------------------------------------------------------------------
-- 3) 로그인 계정이 볼 수 있는 가맹점 vs pending 요청 가맹점 (교집합 확인)
--    아래 login_id 를 브라우저에 쓰는 계정으로 바꾼다. (통합 테스트 예: testuserSTORE)
-- ---------------------------------------------------------------------------
SELECT
    u.user_id,
    u.login_id,
    uf.franchise_id
FROM "user" u
INNER JOIN user_franchise uf ON uf.user_id = u.user_id
WHERE u.is_deleted = false
  AND u.login_id = 'testuserSTORE'
ORDER BY uf.franchise_id;

-- 위 결과의 franchise_ids 에 pending 행의 franchise_id 가 포함되어야
-- GET /api/customer/call-ai/pending 목록에 해당 건이 나온다.

-- ---------------------------------------------------------------------------
-- 4) 선택: UI용으로 request 상태만 맞추고 싶을 때 (주석 해제 후 request_id 수정)
--    gpt_status 는 마이그레이션 CHECK 제약에 맞는 값만 사용한다.
-- ---------------------------------------------------------------------------
-- UPDATE call_ai_classification_request
-- SET
--     review_status = 'WAITING_CUSTOMER_RESOLUTION',
--     gpt_status = 'PENDING_REVIEW',
--     gpt_requested_at = COALESCE(gpt_requested_at, NOW()),
--     gpt_completed_at = COALESCE(gpt_completed_at, NOW()),
--     updated_at = NOW()
-- WHERE call_ai_classification_request_id = 11;
