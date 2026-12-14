-- 제조사 프로모션 (가격·여부·적용기간)
ALTER TABLE product
    ADD COLUMN IF NOT EXISTS manufacturer_promotion_price BIGINT NOT NULL DEFAULT 0;

ALTER TABLE product
    ADD COLUMN IF NOT EXISTS is_manufacturer_promotion BOOLEAN NOT NULL DEFAULT false;

ALTER TABLE product
    ADD COLUMN IF NOT EXISTS manufacturer_promotion_start_date DATE NULL;

ALTER TABLE product
    ADD COLUMN IF NOT EXISTS manufacturer_promotion_end_date DATE NULL;

COMMENT ON COLUMN product.manufacturer_promotion_price IS '제조사 프로모션가';
COMMENT ON COLUMN product.is_manufacturer_promotion IS '제조사 프로모션 여부';
COMMENT ON COLUMN product.manufacturer_promotion_start_date IS '제조사 프로모션 적용 시작일(포함). is_manufacturer_promotion=true일 때 NULL이면 하한 없음';
COMMENT ON COLUMN product.manufacturer_promotion_end_date IS '제조사 프로모션 적용 종료일(포함). is_manufacturer_promotion=true일 때 NULL이면 상한 없음';
