-- mo_ema_comment (PostgreSQL) — 모바일 EMA 자유기술 스키마 정본
-- 변경: 기존 ema_id(일자당 1행) → ema_round_id(차수당 1행)
--       자유기술은 차수(round)마다 작성되므로 round 단위 1:1 로 보관한다.

CREATE TABLE IF NOT EXISTS mo_ema_comment (
    ema_comment_id     BIGSERIAL PRIMARY KEY,
    ema_round_id       BIGINT    NOT NULL,
    comment            TEXT,
    comment_updated_at TIMESTAMP,
    created_at         TIMESTAMP NOT NULL DEFAULT NOW(),
    CONSTRAINT uk_mo_ema_comment_ema_round_id UNIQUE (ema_round_id),
    CONSTRAINT fk_mo_ema_comment_ema_round
        FOREIGN KEY (ema_round_id) REFERENCES mo_ema_round (ema_round_id)
);

-- ============================================================
-- 기존 테이블 마이그레이션 (이미 ema_id 기준으로 운영 중일 때)
-- ema_id 당 1행 → ema_round_id 당 1행으로 재설계
-- ============================================================

-- 1) 새 참조 컬럼 추가
ALTER TABLE mo_ema_comment ADD COLUMN IF NOT EXISTS ema_round_id BIGINT;

-- 2) 기존 ema_id 코멘트를 해당 ema 의 round 로 이관
--    (코멘트가 일자당 1건이었으므로, 매핑할 대표 round 기준은 운영 정책에 맞게 조정)
--    아래는 ema 당 round 가 1건일 때만 안전 — 다건이면 1:1 위배되므로 대상 round 를 명시해 실행할 것
UPDATE mo_ema_comment c
SET ema_round_id = r.ema_round_id
FROM mo_ema_round r
WHERE r.ema_id = c.ema_id
  AND c.ema_round_id IS NULL;

-- 3) 기존 ema_id 기반 제약/컬럼 제거 (제약명은 실제 DB 의 이름으로 교체)
-- ALTER TABLE mo_ema_comment DROP CONSTRAINT IF EXISTS uk_mo_ema_comment_ema_id;
-- ALTER TABLE mo_ema_comment DROP CONSTRAINT IF EXISTS fk_mo_ema_comment_ema;

-- 4) 새 제약 적용
ALTER TABLE mo_ema_comment ALTER COLUMN ema_round_id SET NOT NULL;
ALTER TABLE mo_ema_comment
    ADD CONSTRAINT uk_mo_ema_comment_ema_round_id UNIQUE (ema_round_id);
ALTER TABLE mo_ema_comment
    ADD CONSTRAINT fk_mo_ema_comment_ema_round
        FOREIGN KEY (ema_round_id) REFERENCES mo_ema_round (ema_round_id);

-- 5) 더 이상 쓰지 않는 ema_id 컬럼 제거
ALTER TABLE mo_ema_comment DROP COLUMN IF EXISTS ema_id;
