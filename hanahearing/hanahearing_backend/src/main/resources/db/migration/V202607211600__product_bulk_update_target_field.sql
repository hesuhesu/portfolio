-- 상품별 변경 필드 저장 (작업당 동일 값 → 대상 상품별 개별 값)
CREATE TABLE product_bulk_update_target_field (
    product_bulk_update_target_field_id BIGSERIAL PRIMARY KEY,
    product_bulk_update_target_id       BIGINT       NOT NULL
        REFERENCES product_bulk_update_target (product_bulk_update_target_id) ON DELETE CASCADE,
    field_key                           VARCHAR(50)  NOT NULL,
    field_value                         TEXT         NOT NULL,
    value_type                          VARCHAR(20)  NOT NULL,
    CONSTRAINT uk_product_bulk_update_target_field_target_key
        UNIQUE (product_bulk_update_target_id, field_key),
    CONSTRAINT ck_product_bulk_update_target_field_value_type
        CHECK (value_type IN ('BOOLEAN', 'BIGINT', 'DATE'))
);

CREATE INDEX ix_product_bulk_update_target_field_target
    ON product_bulk_update_target_field (product_bulk_update_target_id);

COMMENT ON TABLE product_bulk_update_target_field IS
    '일괄적용 대상 상품별 변경 필드·값';

COMMENT ON COLUMN product_bulk_update_target_field.product_bulk_update_target_field_id IS
    '대상 상품 필드 행 ID (PK)';

COMMENT ON COLUMN product_bulk_update_target_field.product_bulk_update_target_id IS
    '소속 대상 상품 FK';

COMMENT ON COLUMN product_bulk_update_target_field.field_key IS
    'product 컬럼명 (화이트리스트 14개, 서비스 검증)';

COMMENT ON COLUMN product_bulk_update_target_field.field_value IS
    '적용할 값 (문자열 직렬화)';

COMMENT ON COLUMN product_bulk_update_target_field.value_type IS
    '파싱용 타입: BOOLEAN, BIGINT, DATE';
