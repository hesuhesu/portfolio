-- audiogram 컬럼 추가 (PostgreSQL) — 공용 테이블 수동 적용용
--
-- 대상 DB : hanahearing (PC 백엔드·모바일 백엔드 공유)
-- 모바일 백엔드는 Flyway 미사용 → dev/운영 DB에 컬럼이 없을 때 본 스크립트 실행
--
-- PC Flyway 정본 (적용 순서):
--   1) V202606220001__audiogram_mcl_click_ff_unaided.sql
--   2) V202607060001__audiogram_speech_au_aided.sql
--   3) V202607060002__audiogram_srs_speech_lv.sql
--
-- 컬럼 접두어:
--   r_*     오른쪽 (Right)
--   l_*     왼쪽 (Left)
--   au_*    양이 (Both ears / AU)
--   *_aided_*  보청기 착용 후 (Aided)
--   (접두어 없는 r_/l_ 어음청력) = Unaided(착용 전, 기존 컬럼)
--
-- FF 그래프: r_ff = Aided, l_ff = Unaided (기존 컬럼 재사용, 신규 컬럼 아님)
-- 참고: V202606220001의 r_ff_unaided는 Flyway에만 존재하며 Java/Mapper에서는 미사용

-- =============================================================================
-- 1) 오디오차트 그래프 — MCL click (어음검사 r_mcl / l_mcl 과 별도)
-- =============================================================================
ALTER TABLE audiogram
    ADD COLUMN IF NOT EXISTS r_mcl_click VARCHAR(255) NOT NULL DEFAULT ',,,,,,,,,,',
    ADD COLUMN IF NOT EXISTS l_mcl_click VARCHAR(255) NOT NULL DEFAULT ',,,,,,,,,,',
    ADD COLUMN IF NOT EXISTS r_ff_unaided VARCHAR(255) NOT NULL DEFAULT ',,,,,,,,,,';

-- =============================================================================
-- 2) 어음청력 — AU(양이) Unaided + R/L Aided WRS·SRS
--    (기존 r_wrs_*, l_wrs_*, r_srs, l_srs 등 = Unaided)
-- =============================================================================
ALTER TABLE audiogram
    -- AU Unaided — WRS(단어)
    ADD COLUMN IF NOT EXISTS au_wrs_speech_lv DOUBLE PRECISION NOT NULL DEFAULT 0,
    ADD COLUMN IF NOT EXISTS au_wrs_speech_score DOUBLE PRECISION NOT NULL DEFAULT 0,
    ADD COLUMN IF NOT EXISTS au_wrs_noise_lv DOUBLE PRECISION NOT NULL DEFAULT 0,
    ADD COLUMN IF NOT EXISTS au_wrs_noise_score DOUBLE PRECISION NOT NULL DEFAULT 0,
    -- AU Unaided — SRS(문장) score/noise (speech_lv는 §3에서 추가)
    ADD COLUMN IF NOT EXISTS au_srs DOUBLE PRECISION NOT NULL DEFAULT 0,
    ADD COLUMN IF NOT EXISTS au_srs_noise_lv DOUBLE PRECISION NOT NULL DEFAULT 0,
    ADD COLUMN IF NOT EXISTS au_srs_noise_score DOUBLE PRECISION NOT NULL DEFAULT 0,
    -- R/L Aided — WRS
    ADD COLUMN IF NOT EXISTS r_aided_wrs_speech_lv DOUBLE PRECISION NOT NULL DEFAULT 0,
    ADD COLUMN IF NOT EXISTS l_aided_wrs_speech_lv DOUBLE PRECISION NOT NULL DEFAULT 0,
    ADD COLUMN IF NOT EXISTS r_aided_wrs_speech_score DOUBLE PRECISION NOT NULL DEFAULT 0,
    ADD COLUMN IF NOT EXISTS l_aided_wrs_speech_score DOUBLE PRECISION NOT NULL DEFAULT 0,
    ADD COLUMN IF NOT EXISTS r_aided_wrs_noise_lv DOUBLE PRECISION NOT NULL DEFAULT 0,
    ADD COLUMN IF NOT EXISTS l_aided_wrs_noise_lv DOUBLE PRECISION NOT NULL DEFAULT 0,
    ADD COLUMN IF NOT EXISTS r_aided_wrs_noise_score DOUBLE PRECISION NOT NULL DEFAULT 0,
    ADD COLUMN IF NOT EXISTS l_aided_wrs_noise_score DOUBLE PRECISION NOT NULL DEFAULT 0,
    -- R/L Aided — SRS score/noise (speech_lv는 §3에서 추가)
    ADD COLUMN IF NOT EXISTS r_aided_srs DOUBLE PRECISION NOT NULL DEFAULT 0,
    ADD COLUMN IF NOT EXISTS l_aided_srs DOUBLE PRECISION NOT NULL DEFAULT 0,
    ADD COLUMN IF NOT EXISTS r_aided_srs_noise_lv DOUBLE PRECISION NOT NULL DEFAULT 0,
    ADD COLUMN IF NOT EXISTS l_aided_srs_noise_lv DOUBLE PRECISION NOT NULL DEFAULT 0,
    ADD COLUMN IF NOT EXISTS r_aided_srs_noise_score DOUBLE PRECISION NOT NULL DEFAULT 0,
    ADD COLUMN IF NOT EXISTS l_aided_srs_noise_score DOUBLE PRECISION NOT NULL DEFAULT 0,
    -- AU Aided — WRS
    ADD COLUMN IF NOT EXISTS au_aided_wrs_speech_lv DOUBLE PRECISION NOT NULL DEFAULT 0,
    ADD COLUMN IF NOT EXISTS au_aided_wrs_speech_score DOUBLE PRECISION NOT NULL DEFAULT 0,
    ADD COLUMN IF NOT EXISTS au_aided_wrs_noise_lv DOUBLE PRECISION NOT NULL DEFAULT 0,
    ADD COLUMN IF NOT EXISTS au_aided_wrs_noise_score DOUBLE PRECISION NOT NULL DEFAULT 0,
    -- AU Aided — SRS score/noise (speech_lv는 §3에서 추가)
    ADD COLUMN IF NOT EXISTS au_aided_srs DOUBLE PRECISION NOT NULL DEFAULT 0,
    ADD COLUMN IF NOT EXISTS au_aided_srs_noise_lv DOUBLE PRECISION NOT NULL DEFAULT 0,
    ADD COLUMN IF NOT EXISTS au_aided_srs_noise_score DOUBLE PRECISION NOT NULL DEFAULT 0;

-- =============================================================================
-- 3) SRS(문장청취) — Speech Lv(dB) (기존 r_srs / l_srs / au_srs 등은 Score %)
-- =============================================================================
ALTER TABLE audiogram
    ADD COLUMN IF NOT EXISTS r_srs_speech_lv DOUBLE PRECISION NOT NULL DEFAULT 0,
    ADD COLUMN IF NOT EXISTS l_srs_speech_lv DOUBLE PRECISION NOT NULL DEFAULT 0,
    ADD COLUMN IF NOT EXISTS au_srs_speech_lv DOUBLE PRECISION NOT NULL DEFAULT 0,
    ADD COLUMN IF NOT EXISTS r_aided_srs_speech_lv DOUBLE PRECISION NOT NULL DEFAULT 0,
    ADD COLUMN IF NOT EXISTS l_aided_srs_speech_lv DOUBLE PRECISION NOT NULL DEFAULT 0,
    ADD COLUMN IF NOT EXISTS au_aided_srs_speech_lv DOUBLE PRECISION NOT NULL DEFAULT 0;

-- =============================================================================
-- 적용 확인 (선택)
-- =============================================================================
-- SELECT column_name, data_type, column_default
-- FROM information_schema.columns
-- WHERE table_name = 'audiogram'
--   AND column_name IN (
--       'r_mcl_click', 'l_mcl_click',
--       'au_wrs_speech_lv', 'r_aided_wrs_speech_lv', 'l_aided_wrs_speech_lv',
--       'au_aided_wrs_speech_lv', 'r_srs_speech_lv', 'au_srs_speech_lv'
--   )
-- ORDER BY column_name;
