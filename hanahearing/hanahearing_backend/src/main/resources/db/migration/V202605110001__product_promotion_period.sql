-- 상품 프로모션 적용 기간 (시작·종료일, NULL이면 기간 제한 없음)
ALTER TABLE product
    ADD COLUMN IF NOT EXISTS promotion_start_date DATE NULL;

ALTER TABLE product
    ADD COLUMN IF NOT EXISTS promotion_end_date DATE NULL;

COMMENT ON COLUMN product.promotion_start_date IS '프로모션 적용 시작일(포함). is_promotion=true일 때 NULL이면 하한 없음';
COMMENT ON COLUMN product.promotion_end_date IS '프로모션 적용 종료일(포함). is_promotion=true일 때 NULL이면 상한 없음';
