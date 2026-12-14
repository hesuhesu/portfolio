-- 반품가능 개월 수
ALTER TABLE product
    ADD COLUMN IF NOT EXISTS returnable_months INTEGER NULL;

COMMENT ON COLUMN product.returnable_months IS '반품가능 개월 수';
