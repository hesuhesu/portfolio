-- ============================================================
-- Experience Multi-Item Support Migration
-- 체험 다중 아이템 지원을 위한 DB 스키마 변경
-- ============================================================

-- 1. experience_detail 테이블 생성
CREATE TABLE IF NOT EXISTS experience_detail (
    experience_detail_id BIGSERIAL PRIMARY KEY,
    experience_id BIGINT NOT NULL,
    inventory_id BIGINT NOT NULL,
    product_id BIGINT NOT NULL,
    side VARCHAR(10) NOT NULL,
    color VARCHAR(50) NOT NULL,
    pay_amount BIGINT NOT NULL,
    serial_number VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_experience_detail_experience
        FOREIGN KEY (experience_id) REFERENCES experience(experience_id) ON DELETE CASCADE,
    CONSTRAINT fk_experience_detail_inventory
        FOREIGN KEY (inventory_id) REFERENCES inventory(inventory_id),
    CONSTRAINT fk_experience_detail_product
        FOREIGN KEY (product_id) REFERENCES product(product_id)
);

-- 2. 인덱스 생성
CREATE INDEX IF NOT EXISTS idx_experience_detail_experience_id
    ON experience_detail(experience_id);

CREATE INDEX IF NOT EXISTS idx_experience_detail_inventory_id
    ON experience_detail(inventory_id);

-- 3. experience 테이블의 inventory_id, price 컬럼을 NULL 허용으로 변경
-- (기존 데이터 마이그레이션을 위해 컬럼 삭제 대신 NULL 허용으로 변경)
ALTER TABLE experience
    ALTER COLUMN inventory_id DROP NOT NULL;

ALTER TABLE experience
    ALTER COLUMN price DROP NOT NULL;

-- 4. 기존 experience 데이터를 experience_detail로 마이그레이션
-- (inventory_id가 존재하는 기존 체험 건들을 experience_detail로 이동)
INSERT INTO experience_detail (
    experience_id,
    inventory_id,
    product_id,
    side,
    color,
    pay_amount,
    serial_number
)
SELECT
    e.experience_id,
    e.inventory_id,
    i.product_id,
    COALESCE(i.ear_side, 'Rt'),
    COALESCE(i.color, ''),
    COALESCE(e.price, 0),
    COALESCE(i.serial_number, '')
FROM experience e
JOIN inventory i ON e.inventory_id = i.inventory_id
WHERE e.inventory_id IS NOT NULL
AND NOT EXISTS (
    SELECT 1 FROM experience_detail ed
    WHERE ed.experience_id = e.experience_id
);

-- 5. 코멘트 추가
COMMENT ON TABLE experience_detail IS '체험 상세 아이템 테이블 - 다중 보청기 체험 지원';
COMMENT ON COLUMN experience_detail.experience_detail_id IS '체험 상세 ID (PK)';
COMMENT ON COLUMN experience_detail.experience_id IS '체험 ID (FK)';
COMMENT ON COLUMN experience_detail.inventory_id IS '재고 ID (FK)';
COMMENT ON COLUMN experience_detail.product_id IS '상품 ID (FK)';
COMMENT ON COLUMN experience_detail.side IS '방향 (Lt/Rt)';
COMMENT ON COLUMN experience_detail.color IS '색상';
COMMENT ON COLUMN experience_detail.pay_amount IS '선수금';
COMMENT ON COLUMN experience_detail.serial_number IS '시리얼번호';
