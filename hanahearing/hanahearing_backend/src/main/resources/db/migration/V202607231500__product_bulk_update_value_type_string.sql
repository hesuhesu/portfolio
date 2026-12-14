-- 일괄적용 필드 value_type에 STRING 추가 (상품명 product_name 등)

ALTER TABLE product_bulk_update_field
    DROP CONSTRAINT IF EXISTS ck_product_bulk_update_field_value_type;

ALTER TABLE product_bulk_update_field
    ADD CONSTRAINT ck_product_bulk_update_field_value_type
        CHECK (value_type IN ('BOOLEAN', 'BIGINT', 'DATE', 'STRING'));

COMMENT ON COLUMN product_bulk_update_field.value_type IS
    '파싱용 타입: BOOLEAN, BIGINT, DATE, STRING';

ALTER TABLE product_bulk_update_target_field
    DROP CONSTRAINT IF EXISTS ck_product_bulk_update_target_field_value_type;

ALTER TABLE product_bulk_update_target_field
    ADD CONSTRAINT ck_product_bulk_update_target_field_value_type
        CHECK (value_type IN ('BOOLEAN', 'BIGINT', 'DATE', 'STRING'));

COMMENT ON COLUMN product_bulk_update_target_field.value_type IS
    '파싱용 타입: BOOLEAN, BIGINT, DATE, STRING';
