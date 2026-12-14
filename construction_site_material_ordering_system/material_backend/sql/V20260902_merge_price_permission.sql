-- 단가·금액 권한 통합 (can_view_unit_price + can_view_amount → can_view_price)
-- Flyway 미사용 — DBeaver 등에서 수동 실행

ALTER TABLE account_site
  ADD COLUMN IF NOT EXISTS can_view_price TINYINT(1) NOT NULL DEFAULT 1 COMMENT '단가·금액 조회(Lv4)' AFTER job;

ALTER TABLE account_team
  ADD COLUMN IF NOT EXISTS can_view_price TINYINT(1) NOT NULL DEFAULT 0 COMMENT '단가·금액 조회(Lv5)' AFTER job;

-- 구 컬럼 → 통합 (둘 다 허용됐을 때만 유지)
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

UPDATE account_site SET can_view_price = 1, can_download_excel = 1 WHERE role IN ('3', '4');
UPDATE account_team SET can_view_price = 0, can_download_excel = 0;
