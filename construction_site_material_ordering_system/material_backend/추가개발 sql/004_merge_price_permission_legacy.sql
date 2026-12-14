-- 004: [조건부] 구 3분할 권한 → 단가·금액 통합 마이그레이션
-- can_view_unit_price / can_view_amount 가 있는 DB에서만 실행
-- 이미 003만 실행한 신규 DB는 실행하지 않음

ALTER TABLE account_site
  ADD COLUMN IF NOT EXISTS can_view_price TINYINT(1) NOT NULL DEFAULT 1 COMMENT '단가·금액 조회(Lv4)' AFTER job;

ALTER TABLE account_team
  ADD COLUMN IF NOT EXISTS can_view_price TINYINT(1) NOT NULL DEFAULT 0 COMMENT '단가·금액 조회(Lv5)' AFTER job;

UPDATE account_site
SET can_view_price = IF(can_view_unit_price = 1 AND can_view_amount = 1, 1, 0);

UPDATE account_team
SET can_view_price = IF(can_view_unit_price = 1 AND can_view_amount = 1, 1, 0);

ALTER TABLE account_site
  DROP COLUMN IF EXISTS can_view_unit_price,
  DROP COLUMN IF EXISTS can_view_amount;

ALTER TABLE account_team
  DROP COLUMN IF EXISTS can_view_unit_price,
  DROP COLUMN IF EXISTS can_view_amount;

UPDATE account_site SET can_view_price = 1 WHERE role IN ('3', '4');
UPDATE account_team SET can_view_price = 0;
