-- =============================================================================
-- journey_step context 통합: SALE / EXPERIENCE → COMMON
-- - 대표설정(포커스) 전환으로 진행 트랙이 갈라지던 설계 폐기
-- - 자동체크는 고객 단위 최소 1건(existsAny) 정책과 맞춤
-- - context_id 는 COMMON 에서 미사용(NULL) — 스텝6 EXPERIENCE_EXISTS 등은 anyExperience 폴백
-- - 제약: context_type 을 COMMON 만 허용 (이후 SALE/EXPERIENCE 삽입 불가)
-- - 멱등: 재실행 안전
-- =============================================================================

-- 1) 활성·이력 여정 스텝 모두 COMMON 으로 백필
UPDATE journey_step
SET context_type = 'COMMON',
    context_id = NULL,
    updated_at = NOW()
WHERE context_type IS DISTINCT FROM 'COMMON'
   OR context_id IS NOT NULL;

-- 2) CHECK 제약을 COMMON 전용으로 교체 (SALE/EXPERIENCE 값 삭제 가능 상태)
ALTER TABLE journey_step
    DROP CONSTRAINT IF EXISTS ck_journey_step_context_type;

ALTER TABLE journey_step
    ADD CONSTRAINT ck_journey_step_context_type
        CHECK (context_type = 'COMMON');

COMMENT ON COLUMN journey_step.context_type IS
    '스텝 컨텍스트 — 2026-10 이후 COMMON 고정(구 SALE/EXPERIENCE 폐기)';
COMMENT ON COLUMN journey_step.context_id IS
    '미사용(NULL). 결제·체험 판정은 고객 단위 existsAny / 헤더 앵커·폴백 사용';
