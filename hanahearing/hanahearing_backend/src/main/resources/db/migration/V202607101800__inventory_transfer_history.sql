-- =============================================================================
-- 재고 이동: inventory_history에 이동 추적 컬럼 추가
-- - from_franchise_id / to_franchise_id / from_inventory_id
-- - 판매상태 코드 8(이동 완료)은 애플리케이션 enum — DB CHECK 없음
-- =============================================================================

ALTER TABLE inventory_history
    ADD COLUMN IF NOT EXISTS from_franchise_id INTEGER,
    ADD COLUMN IF NOT EXISTS to_franchise_id INTEGER,
    ADD COLUMN IF NOT EXISTS from_inventory_id BIGINT;

COMMENT ON COLUMN inventory_history.from_franchise_id IS '재고 이동 출발 센터 (이동 이벤트 행만)';
COMMENT ON COLUMN inventory_history.to_franchise_id IS '재고 이동 도착 센터 (이동 이벤트 행만)';
COMMENT ON COLUMN inventory_history.from_inventory_id IS '이동 원본 inventory_id (목적지 이력·이동 이벤트)';
