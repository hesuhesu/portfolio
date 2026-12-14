-- ============================================================
-- 제조사 주문 상태 관리 테이블 마이그레이션
-- 변경 내용: 주문 단위 → 주문 상품(orders_item) 단위 상태 관리
-- 작성일: 2025-12-12
-- ============================================================

-- 1. 기존 테이블 삭제 (주문 단위 상태 관리 테이블)
DROP TABLE IF EXISTS manufacturer_order_status;

-- 2. 새 테이블 생성 (주문 상품 단위 상태 관리 테이블)
CREATE TABLE manufacturer_order_item_status (
    -- 기본 키
    manufacturer_order_item_status_id BIGSERIAL PRIMARY KEY,

    -- 외래 키
    orders_item_id BIGINT NOT NULL,           -- 주문 상품 ID
    manufacturer_id INTEGER NOT NULL,         -- 제조사 ID

    -- 상태 타임스탬프 (각 버튼을 마지막으로 누른 시각)
    viewed_at TIMESTAMP NULL,                 -- 조회 시각 (NULL = 미확인)
    processed_at TIMESTAMP NULL,              -- 처리 시각
    hold_at TIMESTAMP NULL,                   -- 보류 시각
    canceled_at TIMESTAMP NULL,               -- 취소 시각

    -- 메타 데이터
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    -- 제약 조건
    CONSTRAINT uk_orders_item_manufacturer UNIQUE (orders_item_id, manufacturer_id),
    CONSTRAINT fk_orders_item FOREIGN KEY (orders_item_id)
        REFERENCES orders_item(orders_item_id) ON DELETE CASCADE,
    CONSTRAINT fk_manufacturer FOREIGN KEY (manufacturer_id)
        REFERENCES manufacturer(manufacturer_id) ON DELETE CASCADE
);

-- 3. 인덱스 생성 (성능 최적화)
CREATE INDEX idx_manufacturer_order_item_status_item
    ON manufacturer_order_item_status(orders_item_id);

CREATE INDEX idx_manufacturer_order_item_status_manufacturer
    ON manufacturer_order_item_status(manufacturer_id);

CREATE INDEX idx_manufacturer_order_item_status_viewed
    ON manufacturer_order_item_status(viewed_at)
    WHERE viewed_at IS NULL;  -- 미확인 상품 빠른 조회

-- 4. 테이블 코멘트 (선택 사항)
COMMENT ON TABLE manufacturer_order_item_status IS '제조사 주문 상품 상태 관리 (orders_item 단위)';
COMMENT ON COLUMN manufacturer_order_item_status.orders_item_id IS '주문 상품 ID';
COMMENT ON COLUMN manufacturer_order_item_status.manufacturer_id IS '제조사 ID';
COMMENT ON COLUMN manufacturer_order_item_status.viewed_at IS '조회 시각 (NULL = 미확인)';
COMMENT ON COLUMN manufacturer_order_item_status.processed_at IS '처리 버튼 마지막 클릭 시각';
COMMENT ON COLUMN manufacturer_order_item_status.hold_at IS '보류 버튼 마지막 클릭 시각';
COMMENT ON COLUMN manufacturer_order_item_status.canceled_at IS '취소 버튼 마지막 클릭 시각';

-- ============================================================
-- 실행 후 확인
-- ============================================================
-- 테이블 생성 확인
SELECT table_name, column_name, data_type, is_nullable
FROM information_schema.columns
WHERE table_name = 'manufacturer_order_item_status'
ORDER BY ordinal_position;

-- 인덱스 확인
SELECT indexname, indexdef
FROM pg_indexes
WHERE tablename = 'manufacturer_order_item_status';

-- ============================================================
-- 참고: 현재 상태 판정 로직
-- ============================================================
-- 현재 상태는 가장 최근 타임스탬프를 기준으로 판정:
-- 1. processed_at >= hold_at AND processed_at >= canceled_at → "processed"
-- 2. hold_at >= processed_at AND hold_at >= canceled_at → "hold"
-- 3. canceled_at >= processed_at AND canceled_at >= hold_at → "canceled"
-- 4. 모두 NULL → 상태 없음
--
-- 미확인 여부: viewed_at IS NULL
-- ============================================================