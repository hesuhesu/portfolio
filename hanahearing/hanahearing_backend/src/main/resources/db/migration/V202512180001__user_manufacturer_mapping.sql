-- Step 1: user_manufacturer 매핑 테이블 생성
CREATE TABLE user_manufacturer (
    user_manufacturer_id SERIAL PRIMARY KEY,
    user_id INT NOT NULL,
    manufacturer_id INT NOT NULL,
    created_at TIMESTAMP DEFAULT NOW(),

    CONSTRAINT fk_user_manufacturer_user
        FOREIGN KEY (user_id) REFERENCES "user"(user_id) ON DELETE CASCADE,
    CONSTRAINT fk_user_manufacturer_manufacturer
        FOREIGN KEY (manufacturer_id) REFERENCES manufacturer(manufacturer_id) ON DELETE CASCADE,
    CONSTRAINT uk_user_manufacturer
        UNIQUE (user_id, manufacturer_id)
);

CREATE INDEX idx_user_manufacturer_user_id ON user_manufacturer(user_id);
CREATE INDEX idx_user_manufacturer_manufacturer_id ON user_manufacturer(manufacturer_id);

-- Step 2: 기존 데이터 마이그레이션
INSERT INTO user_manufacturer (user_id, manufacturer_id, created_at)
SELECT user_id, manufacturer_id, NOW()
FROM "user"
WHERE manufacturer_id IS NOT NULL AND is_deleted = false;

-- Step 3: 데이터 검증
DO $$
DECLARE
    original_count INT;
    migrated_count INT;
BEGIN
    SELECT COUNT(*) INTO original_count
    FROM "user"
    WHERE manufacturer_id IS NOT NULL AND is_deleted = false;

    SELECT COUNT(*) INTO migrated_count
    FROM user_manufacturer;

    IF original_count != migrated_count THEN
        RAISE EXCEPTION 'Migration failed: original=%, migrated=%',
            original_count, migrated_count;
    END IF;
END $$;

-- Step 4: user 테이블에서 manufacturer_id 컬럼 삭제
ALTER TABLE "user" DROP COLUMN IF EXISTS manufacturer_id;
