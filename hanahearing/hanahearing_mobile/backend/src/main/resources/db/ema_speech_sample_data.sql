-- 말소리 이해 능력 API 검증용 — EMA 청취기록 샘플 응답
-- 선행: ema_survey_seed.sql(질문 마스터), 로그인 가능한 mo_app_code 존재
--
-- 1) 아래 v_code 값을 본인 mo_app_code.code 로 변경
-- 2) psql / DBeaver 등에서 실행
--
-- 기대 결과(대략):
--   일반 환경 60%, -20%p 개선 / 소음 환경 80%

BEGIN;

DO $$
DECLARE
    -- ▼▼▼ 로그인한 계정의 앱코드로 변경 ▼▼▼
    v_code        TEXT := 'YOUR_APP_CODE';
    v_app_code_id BIGINT;
    v_ema_id      BIGINT;
    v_round_id    BIGINT;
BEGIN
    SELECT app_code_id INTO v_app_code_id
    FROM mo_app_code
    WHERE code = v_code;

    IF v_app_code_id IS NULL THEN
        RAISE EXCEPTION 'mo_app_code.code=% 없음. SELECT code FROM mo_app_code; 로 확인하세요.', v_code;
    END IF;

    -- 최근 30일 · 착용 · 소음(Q4 402·ordinal 2) · Y1 4점
    INSERT INTO mo_ema (app_code_id, ema_date)
    VALUES (v_app_code_id, CURRENT_DATE - INTERVAL '5 days')
    RETURNING ema_id INTO v_ema_id;

    INSERT INTO mo_ema_round (ema_id, daily_sequence, start_at, end_at)
    VALUES (v_ema_id, 1, CURRENT_TIMESTAMP - INTERVAL '5 days',
            CURRENT_TIMESTAMP - INTERVAL '5 days')
    RETURNING ema_round_id INTO v_round_id;

    INSERT INTO mo_ema_item (ema_round_id, ema_question_item_id) VALUES
        (v_round_id, 101), (v_round_id, 402), (v_round_id, 704);

    -- 최근 30일 · 착용 · 일반(Q4 403·ordinal 3) · Y1 3점 → 일반 평균 3.0 → 60%
    INSERT INTO mo_ema (app_code_id, ema_date)
    VALUES (v_app_code_id, CURRENT_DATE - INTERVAL '12 days')
    RETURNING ema_id INTO v_ema_id;

    INSERT INTO mo_ema_round (ema_id, daily_sequence, start_at, end_at)
    VALUES (v_ema_id, 1, CURRENT_TIMESTAMP - INTERVAL '12 days',
            CURRENT_TIMESTAMP - INTERVAL '12 days')
    RETURNING ema_round_id INTO v_round_id;

    INSERT INTO mo_ema_item (ema_round_id, ema_question_item_id) VALUES
        (v_round_id, 101), (v_round_id, 403), (v_round_id, 703);

    -- 최근 30일 · 착용 · 일반(Q4 405·ordinal 5) · Y1 2점
    INSERT INTO mo_ema (app_code_id, ema_date)
    VALUES (v_app_code_id, CURRENT_DATE - INTERVAL '8 days')
    RETURNING ema_id INTO v_ema_id;

    INSERT INTO mo_ema_round (ema_id, daily_sequence, start_at, end_at)
    VALUES (v_ema_id, 2, CURRENT_TIMESTAMP - INTERVAL '8 days',
            CURRENT_TIMESTAMP - INTERVAL '8 days')
    RETURNING ema_round_id INTO v_round_id;

    INSERT INTO mo_ema_item (ema_round_id, ema_question_item_id) VALUES
        (v_round_id, 101), (v_round_id, 405), (v_round_id, 702);

    INSERT INTO mo_ema (app_code_id, ema_date)
    VALUES (v_app_code_id, CURRENT_DATE - INTERVAL '20 days')
    RETURNING ema_id INTO v_ema_id;

    INSERT INTO mo_ema_round (ema_id, daily_sequence, start_at, end_at)
    VALUES (v_ema_id, 1, CURRENT_TIMESTAMP - INTERVAL '20 days',
            CURRENT_TIMESTAMP - INTERVAL '20 days')
    RETURNING ema_round_id INTO v_round_id;

    INSERT INTO mo_ema_item (ema_round_id, ema_question_item_id) VALUES
        (v_round_id, 101), (v_round_id, 404), (v_round_id, 702);
    -- 일반(Q4 404·ordinal 4) 평균 2.0 → 40%

    -- 직전 30일 · 일반 Y1 3점 → 60% (개선 +10%p)
    INSERT INTO mo_ema (app_code_id, ema_date)
    VALUES (v_app_code_id, CURRENT_DATE - INTERVAL '35 days')
    RETURNING ema_id INTO v_ema_id;

    INSERT INTO mo_ema_round (ema_id, daily_sequence, start_at, end_at)
    VALUES (v_ema_id, 1, CURRENT_TIMESTAMP - INTERVAL '35 days',
            CURRENT_TIMESTAMP - INTERVAL '35 days')
    RETURNING ema_round_id INTO v_round_id;

    INSERT INTO mo_ema_item (ema_round_id, ema_question_item_id) VALUES
        (v_round_id, 101), (v_round_id, 401), (v_round_id, 703);

    RAISE NOTICE '샘플 청취기록 5회 삽입 완료 (app_code=%)', v_code;
END $$;

COMMIT;

-- 앱코드 목록 확인:
-- SELECT code, customer_id FROM mo_app_code ORDER BY app_code_id DESC LIMIT 20;
