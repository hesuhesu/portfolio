-- =============================================================================
-- 체크리스트 템플릿 시드 + 스텝8·12 보정(기존 분산 마이그레이션 통합)
-- - 최초 INSERT: ON CONFLICT DO NOTHING
-- - 스텝8·스텝12 활성 여정 반영, K-APHAB 부록 스텝2→8·post 스텝10→12 이관은 기존 DB 업그레이드용
-- =============================================================================

-- 스텝12 K-IOI-HA 응답·PDF 메타(구 V202604230001 DDL + V202604240001 컬럼 통합)
CREATE TABLE IF NOT EXISTS customer_k_ioi_ha (
    customer_id      BIGINT PRIMARY KEY
        REFERENCES customer (customer_id) ON DELETE CASCADE,
    record_date      VARCHAR(8) NOT NULL,
    snapshot_name    VARCHAR(255),
    snapshot_gender  VARCHAR(32),
    snapshot_birth   DATE,
    q1               SMALLINT,
    q2               SMALLINT,
    q3               SMALLINT,
    q4               SMALLINT,
    q5               SMALLINT,
    q6               SMALLINT,
    q7               SMALLINT,
    pdf_file_key     VARCHAR(255),
    pdf_generated_at TIMESTAMP,
    created_at       TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at       TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS ix_customer_k_ioi_ha_updated
    ON customer_k_ioi_ha (updated_at);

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
    -- STEP 1
    (1, 'CID 선별 및 전화상담 기록', TRUE, TRUE, 5, 'MANUAL_ONLY', NULL, 10, NULL, NOW(), NOW()),
    (1, '신규상담 수동 문자 발송(하나케어 앱 초대 링크 포함)', TRUE, TRUE, 4, 'NEW_CONSULT_RESERVE_SMS_RECORDED', NULL, 30, NULL, NOW(), NOW()),
    (1, '전화/앱 예약 접수', TRUE, TRUE, 2, 'RESERVE_EXISTS', NULL, 20, NULL, NOW(), NOW()),
    (1, '내원 확인(방문확인)', TRUE, TRUE, 2, 'RESERVE_VISIT_CONFIRMED', NULL, 40, NULL, NOW(), NOW()),

    -- STEP 2
    (2, '개인정보동의', TRUE, TRUE, 3, 'CUSTOMER_TERMS_AGREED', NULL, 10, NULL, NOW(), NOW()),
    (2, '고객정보등록 - 성함', TRUE, TRUE, 3, 'CUSTOMER_NAME_PRESENT', NULL, 20, NULL, NOW(), NOW()),
    (2, '고객정보등록 - 구분', FALSE, TRUE, 1, 'CUSTOMER_TYPE_PRESENT', NULL, 30, NULL, NOW(), NOW()),
    (2, '고객정보등록 - 생년월일', FALSE, TRUE, 1, 'CUSTOMER_BIRTH_PRESENT', NULL, 40, NULL, NOW(), NOW()),
    (2, '고객정보등록 - 성별', FALSE, TRUE, 1, 'CUSTOMER_GENDER_PRESENT', NULL, 50, NULL, NOW(), NOW()),
    (2, '고객정보등록 - 장애정도', FALSE, TRUE, 1, 'CUSTOMER_DISABILITY_PRESENT', NULL, 60, NULL, NOW(), NOW()),
    (2, '고객정보등록 - 담당자', FALSE, TRUE, 1, 'CUSTOMER_CHARGE_USER_PRESENT', NULL, 70, NULL, NOW(), NOW()),
    (2, '고객정보등록 - 연락처', TRUE, TRUE, 3, 'CUSTOMER_PHONE_SMS_READY', NULL, 80, NULL, NOW(), NOW()),
    (2, 'K-APHAB baseline (Form A)', TRUE, TRUE, 3, 'K_APHAB_FORM_A_STEP2_COMPLETE', NULL, 90, NOW(), NOW(), NOW()),

    -- STEP 3
    (3, '기도 청력검사', TRUE, TRUE, 1, 'AUDIOGRAM_EXISTS', NULL, 10, NULL, NOW(), NOW()),
    (3, '골도 청력검사', FALSE, TRUE, 5, 'AUDIOGRAM_BC_PRESENT', NULL, 20, NULL, NOW(), NOW()),
    (3, '기도 청력 차폐검사 및 참고사항 입력', TRUE, TRUE, 0, 'AUDIOGRAM_AC_MASKING_PTA_GAP', NULL, 30, NULL, NOW(), NOW()),
    (3, '골도 청력 차폐검사', FALSE, TRUE, 5, 'AUDIOGRAM_BC_MASKING_OR_REMARK', NULL, 40, NULL, NOW(), NOW()),

    -- STEP 4
    (4, 'SRT 검사', TRUE, TRUE, 1, 'AUDIOGRAM_SRT_BOTH', NULL, 10, NULL, NOW(), NOW()),
    (4, 'MCL 검사', TRUE, TRUE, 1, 'AUDIOGRAM_MCL_BOTH', NULL, 20, NULL, NOW(), NOW()),
    (4, 'UCL 검사', TRUE, TRUE, 1, 'AUDIOGRAM_UCL_BOTH', NULL, 30, NULL, NOW(), NOW()),
    (4, 'WRS 검사', TRUE, TRUE, 0, 'AUDIOGRAM_WRS_RULE', 20, 40, NULL, NOW(), NOW()),
    (4, 'SRS 검사', FALSE, TRUE, 3, 'AUDIOGRAM_SRS_RULE', 20, 50, NULL, NOW(), NOW()),

    -- STEP 5 (CARP만 CONSULTATION_CARP_PRESENT 자동, 나머지 수동)
    (5, '하나히어링 12단계 임상 프로토콜 안내', TRUE, TRUE, 2, 'MANUAL_ONLY', NULL, 10, NULL, NOW(), NOW()),
    (5, '하나히어링 전국 8대 무상수리서비스 안내', TRUE, TRUE, 2, 'MANUAL_ONLY', NULL, 20, NULL, NOW(), NOW()),
    (5, '하나케어 앱 안내', TRUE, TRUE, 2, 'MANUAL_ONLY', NULL, 30, NULL, NOW(), NOW()),
    (5, 'CARP 입력', TRUE, TRUE, 5, 'CONSULTATION_CARP_PRESENT', NULL, 40, NULL, NOW(), NOW()),

    -- STEP 6 (전부 수동)
    (6, 'HAF360 가상음향환경 시뮬레이션', TRUE, TRUE, 3, 'MANUAL_ONLY', NULL, 10, NULL, NOW(), NOW()),
    (6, '교차 청음 선호도 확인', TRUE, TRUE, 3, 'MANUAL_ONLY', NULL, 20, NULL, NOW(), NOW()),

    -- STEP 7
    (7, '체험 개시', TRUE, FALSE, 1, 'EXPERIENCE_START_READY', NULL, 5, NULL, NOW(), NOW()),
    (7, '결제 완료', TRUE, FALSE, 1, 'PAYMENT_COMPLETED_BY_CONTEXT', NULL, 10, NULL, NOW(), NOW()),
    (7, '판매계약서, 인도완료증 서명', FALSE, FALSE, 1, 'STEP7_SIGNED_DOCS_BY_CONTEXT', NULL, 20, NULL, NOW(), NOW()),
    (7, '판매계약서, 인도완료증 전달', FALSE, FALSE, 3, 'STEP7_DOCS_DELIVERED_BY_CONTEXT', NULL, 30, NULL, NOW(), NOW()),

    -- STEP 8 (착용: 수동 체크 + K-APHAB 청각편익 부록 자동)
    (8, 'K-APHAB 청각편익 프로파일 (24문항 부록)', TRUE, TRUE, 3, 'K_APHAB_BENEFIT_PROFILE_STEP8_COMPLETE', NULL, 6, NULL, NOW(), NOW()),
    (8, '착용방법설명', FALSE, TRUE, 1, 'MANUAL_ONLY', NULL, 10, NULL, NOW(), NOW()),
    (8, '배터리/충전 안내', FALSE, TRUE, 2, 'MANUAL_ONLY', NULL, 20, NULL, NOW(), NOW()),
    (8, '초기 이득 설정', FALSE, TRUE, 1, 'MANUAL_ONLY', NULL, 30, NULL, NOW(), NOW()),
    (8, '피드백 매니저 실행', FALSE, TRUE, 2, 'MANUAL_ONLY', NULL, 40, NULL, NOW(), NOW()),
    (8, '첫 착용 설명서 배부 및 설명', FALSE, TRUE, 2, 'MANUAL_ONLY', NULL, 50, NULL, NOW(), NOW()),
    (8, '제조사 앱 블루투스 연결 및 설명', FALSE, TRUE, 2, 'MANUAL_ONLY', NULL, 60, NULL, NOW(), NOW()),
    (8, '하나케어(본인/보호자) 앱 활성화 및 Trial(EMA, 첫 착용 가이드) 인증', TRUE, TRUE, 0, 'MANUAL_ONLY', NULL, 70, NULL, NOW(), NOW()),
    (8, 'EMA 설명 및 환자-센터간의 살아있는 소통 안내', FALSE, TRUE, 4, 'MANUAL_ONLY', NULL, 80, NULL, NOW(), NOW()),
    (8, '보청기, 청력관리 메뉴 설명', FALSE, TRUE, 2, 'MANUAL_ONLY', NULL, 90, NULL, NOW(), NOW()),
    (8, '12단계 케어 프로세스 안내', FALSE, TRUE, 2, 'MANUAL_ONLY', NULL, 100, NULL, NOW(), NOW()),
    (8, '원격피팅 프로그램 설치', FALSE, TRUE, 2, 'MANUAL_ONLY', NULL, 110, NULL, NOW(), NOW()),
    (8, '기록상담 예약', FALSE, TRUE, 2, 'RESERVE_PURPOSE_EXISTS', 8, 120, NULL, NOW(), NOW()),

    -- STEP 9 (기록상담)
    (9, '하나케어(본인/보호자) 앱 첫 청취 기록', FALSE, TRUE, 0, 'EMA_LISTENING_RECORD_EXISTS', NULL, 10, NULL, NOW(), NOW()),
    (9, 'EMA 기반 불편사항 체크 및 이득 조절', TRUE, TRUE, 3, 'MANUAL_ONLY', NULL, 20, NULL, NOW(), NOW()),
    (9, '착용 데이터 로깅 확인', TRUE, TRUE, 3, 'FILE_MIN_COUNT', 1, 30, NULL, NOW(), NOW()),
    (9, '앱 사용 현황 확인', TRUE, TRUE, 3, 'EMA_LISTENING_USAGE_RATIO', 50, 40, NULL, NOW(), NOW()),
    (9, '청각보조기기(TV 스트리머 등) 안내', TRUE, TRUE, 3, 'MANUAL_ONLY', NULL, 50, NULL, NOW(), NOW()),
    (9, '착용검사 예약', TRUE, TRUE, 2, 'RESERVE_PURPOSE_EXISTS', 4, 60, NULL, NOW(), NOW()),

    -- STEP 10 (착용검사 — 수동 체크, FF만 필수)
    (10, 'EMA 기반 피드백/불편사항 반영', FALSE, TRUE, 2, 'MANUAL_ONLY', NULL, 10, NULL, NOW(), NOW()),
    (10, '소리 세팅 미세 조절', FALSE, TRUE, 2, 'MANUAL_ONLY', NULL, 20, NULL, NOW(), NOW()),
    (10, '착용 전후 청취 향상 평가(FF)', TRUE, TRUE, 0, 'MANUAL_ONLY', NULL, 30, NULL, NOW(), NOW()),
    (10, '착용 후 평가 결과 설명(순음, 어음)', FALSE, TRUE, 5, 'RESERVE_PURPOSE_EXISTS', 11, 40, NULL, NOW(), NOW()),
    (10, '실이측정 예약', FALSE, TRUE, 2, 'RESERVE_PURPOSE_EXISTS', 9, 50, NULL, NOW(), NOW()),

    -- STEP 11 (실이측정)
    (11, 'REM 타겟 매치', TRUE, TRUE, 0, 'FILE_MIN_COUNT', 1, 20, NULL, NOW(), NOW()),
    (11, 'REM 원리 및 검사 결과 설명', FALSE, TRUE, 5, 'MANUAL_ONLY', NULL, 30, NULL, NOW(), NOW()),
    (11, 'EMA·청력 변화 기반 피팅 재조정', FALSE, TRUE, 2, 'MANUAL_ONLY', NULL, 40, NULL, NOW(), NOW()),
    (11, '정기관리', FALSE, TRUE, 2, 'RESERVE_PURPOSE_EXISTS', 10, 50, NULL, NOW(), NOW())
ON CONFLICT (step_no, item_label) DO NOTHING;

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
    (12, 'K-IOI-HA (최종 만족도·사용결과)', TRUE, TRUE, 0, 'K_IOI_HA_STEP12_COMPLETE', NULL, 10, NULL, NOW(), NOW()),
    (12, 'K-APHAB post (보청기 사용 시)', TRUE, TRUE, 0, 'K_APHAB_BENEFIT_PROFILE_STEP12_POST_COMPLETE', NULL, 15, NULL, NOW(), NOW()),
    (12, 'EMA·청력 변화 기반 피팅 재조정', FALSE, TRUE, 5, 'MANUAL_ONLY', NULL, 20, NULL, NOW(), NOW()),
    (12, '6개월 주기 정기 청력검사 SMS 발송', FALSE, TRUE, 5, 'MANUAL_ONLY', NULL, 30, NULL, NOW(), NOW()),
    (12, '연 2회 순음+어음 검사', FALSE, TRUE, 3, 'AUDIOGRAM_AT_LEAST_TWO_WITHIN_ONE_YEAR_FROM_LATEST', NULL, 40, NULL, NOW(), NOW()),
    (12, '피팅 재조정 (청력 변화 시)', FALSE, TRUE, 2, 'MANUAL_ONLY', NULL, 50, NULL, NOW(), NOW()),
    (12, '하나히어링 전국 8대 무상수리서비스 안내', FALSE, TRUE, 3, 'MANUAL_ONLY', NULL, 60, NULL, NOW(), NOW())
ON CONFLICT (step_no, item_label) DO UPDATE
SET required_yn     = EXCLUDED.required_yn,
    allow_manual_yn = EXCLUDED.allow_manual_yn,
    points          = EXCLUDED.points,
    rule_type       = EXCLUDED.rule_type,
    rule_param_int  = EXCLUDED.rule_param_int,
    sort_order      = EXCLUDED.sort_order,
    deleted_at      = NULL,
    updated_at      = NOW();

-- 스텝12 구 템플릿(soft-delete)만 가리키는 journey_step_item 제거
DELETE FROM journey_step_item jsi
WHERE EXISTS (SELECT 1
              FROM journey_checklist_item_template jt
              WHERE jt.template_item_id = jsi.template_item_id
                AND jt.step_no = 12
                AND jt.deleted_at IS NOT NULL);

-- 활성 여정 스텝12에 신규 템플릿별 journey_step_item 추가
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
                        AND jt.item_label IN (
                                              'K-IOI-HA (최종 만족도·사용결과)',
                                              'K-APHAB post (보청기 사용 시)',
                                              'EMA·청력 변화 기반 피팅 재조정',
                                              '6개월 주기 정기 청력검사 SMS 발송',
                                              '연 2회 순음+어음 검사',
                                              '피팅 재조정 (청력 변화 시)',
                                              '하나히어링 전국 8대 무상수리서비스 안내'
                            )
WHERE js.step_no = 12
  AND NOT EXISTS (SELECT 1
                  FROM journey_step_item x
                  WHERE x.journey_step_id = js.journey_step_id
                    AND x.template_item_id = jt.template_item_id);

-- 활성 여정 스텝8에 K-APHAB 청각편익 프로파일 항목 추가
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
                        AND jt.item_label = 'K-APHAB 청각편익 프로파일 (24문항 부록)'
WHERE js.step_no = 8
  AND NOT EXISTS (SELECT 1
                  FROM journey_step_item x
                  WHERE x.journey_step_id = js.journey_step_id
                    AND x.template_item_id = jt.template_item_id);
