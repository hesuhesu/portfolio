-- 체험 선결제: experience_detail 재고 미할당 허용 + 주문 품목 연결
ALTER TABLE experience_detail
    ALTER COLUMN inventory_id DROP NOT NULL;

ALTER TABLE orders_item
    ADD COLUMN IF NOT EXISTS experience_detail_id BIGINT NULL;

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint WHERE conname = 'fk_orders_item_experience_detail'
    ) THEN
        ALTER TABLE orders_item
            ADD CONSTRAINT fk_orders_item_experience_detail
                FOREIGN KEY (experience_detail_id)
                    REFERENCES experience_detail (experience_detail_id);
    END IF;
END $$;

CREATE INDEX IF NOT EXISTS idx_orders_item_experience_detail_id
    ON orders_item (experience_detail_id)
    WHERE experience_detail_id IS NOT NULL;

COMMENT ON COLUMN orders_item.experience_detail_id IS '체험 선결제 품목 연결 (experience_detail FK)';
