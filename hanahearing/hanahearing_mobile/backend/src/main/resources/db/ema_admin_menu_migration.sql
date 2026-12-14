-- EMA 관리자 메뉴 선행 마이그레이션
-- 1. 질문/문항 활성 상태 컬럼 추가
-- 2. 월간 리포트 설정 테이블 생성 + 기본 시드
-- 로컬/개발 DB에서 psql 등으로 1회 실행

-- ============================================================
-- 1. mo_ema_question / mo_ema_question_item: is_active 추가
--    기존 데이터는 DEFAULT true로 자동 활성
-- ============================================================

ALTER TABLE mo_ema_question
    ADD COLUMN is_active boolean NOT NULL DEFAULT true;

ALTER TABLE mo_ema_question_item
    ADD COLUMN is_active boolean NOT NULL DEFAULT true;

-- ============================================================
-- 2. mo_config_ema_stat: 월간 리포트 설정 테이블
-- ============================================================

CREATE TABLE mo_config_ema_stat (
    stat_config_id      bigint       GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    stat_name           varchar(100) NOT NULL,               -- 표시명 ("환경별 만족도")
    stat_type           varchar(10)  NOT NULL,               -- AVG | COUNT (평균 | 순위)
    group_question_id   bigint       NOT NULL,               -- 기준 질문
    target_question_id  bigint       NULL,                   -- 척도 질문 (COUNT/null=순위)
    priority            int          NOT NULL DEFAULT 0,     -- 표시 순서
    is_active           boolean      NOT NULL DEFAULT true,
    created_at          timestamp    NULL DEFAULT now(),
    updated_at          timestamp    NULL
);

COMMENT ON TABLE  mo_config_ema_stat IS 'EMA 월간 리포트 통계 설정';
COMMENT ON COLUMN mo_config_ema_stat.stat_name          IS '통계 항목 표시명';
COMMENT ON COLUMN mo_config_ema_stat.stat_type          IS 'AVG=평균, COUNT=순위(카운트)';
COMMENT ON COLUMN mo_config_ema_stat.group_question_id  IS '기준 질문 (그룹핑 기준)';
COMMENT ON COLUMN mo_config_ema_stat.target_question_id IS '척도 질문 (AVG일 때 필수, COUNT일 때 null)';

-- ============================================================
-- 3. 기본 시드: 스토리보드 Tab4 기본 항목 3종
--    환경별 만족도 / 활동별 말소리 이해도 / 불편증상 TOP
-- ============================================================

INSERT INTO mo_config_ema_stat (stat_name, stat_type, group_question_id, target_question_id, priority) VALUES
('환경별 만족도',       'AVG',   (SELECT ema_question_id FROM mo_ema_question WHERE code = 'Q2'), (SELECT ema_question_id FROM mo_ema_question WHERE code = 'Y1'), 1),
('활동별 말소리 이해도', 'AVG',   (SELECT ema_question_id FROM mo_ema_question WHERE code = 'Q3'), (SELECT ema_question_id FROM mo_ema_question WHERE code = 'Y1'), 2),
('불편증상 TOP',        'COUNT', (SELECT ema_question_id FROM mo_ema_question WHERE code = 'Y3'), NULL, 3);
