-- 공지 대상 가맹구분: 하나히어링 / 케어히어링 / 둘 다 (알림·목록 가시성 연동)
ALTER TABLE notices
    ADD COLUMN IF NOT EXISTS target_brand VARCHAR(20) NOT NULL DEFAULT 'ALL';

COMMENT ON COLUMN notices.target_brand IS '공지 대상 가맹구분: HANA=하나히어링, CARE=케어히어링, ALL=전체';

ALTER TABLE notices
    DROP CONSTRAINT IF EXISTS ck_notices_target_brand;

ALTER TABLE notices
    ADD CONSTRAINT ck_notices_target_brand
        CHECK (target_brand IN ('HANA', 'CARE', 'ALL'));
