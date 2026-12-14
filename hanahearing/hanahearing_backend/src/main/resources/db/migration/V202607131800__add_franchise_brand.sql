-- 가맹구분(브랜드): 하나히어링 / 케어히어링
ALTER TABLE franchise
    ADD COLUMN IF NOT EXISTS franchise_brand VARCHAR(20) NOT NULL DEFAULT 'HANA';

COMMENT ON COLUMN franchise.franchise_brand IS '가맹구분(브랜드): HANA=하나히어링, CARE=케어히어링';

ALTER TABLE franchise
    DROP CONSTRAINT IF EXISTS ck_franchise_franchise_brand;

ALTER TABLE franchise
    ADD CONSTRAINT ck_franchise_franchise_brand
        CHECK (franchise_brand IN ('HANA', 'CARE'));
