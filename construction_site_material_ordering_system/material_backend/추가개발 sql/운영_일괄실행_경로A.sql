-- =============================================================================
-- 운영 DB 반영 — 경로 A (일반)
-- 조건: can_view_unit_price / can_view_amount 없음
-- DBeaver에서 구역별 실행 (전체 한 번에 실행하지 말고 단계 확인)
-- =============================================================================

-- [1] 001_material_category_norm_columns.sql
ALTER TABLE material
  ADD COLUMN IF NOT EXISTS category1_norm VARCHAR(512) NULL COMMENT 'cat1 정규화' AFTER category3,
  ADD COLUMN IF NOT EXISTS category2_norm VARCHAR(512) NULL COMMENT 'cat2 정규화' AFTER category1_norm,
  ADD COLUMN IF NOT EXISTS category3_norm VARCHAR(512) NULL COMMENT 'cat3 정규화' AFTER category2_norm,
  ADD COLUMN IF NOT EXISTS product_norm VARCHAR(1536) NULL COMMENT 'norm1|norm2|norm3' AFTER category3_norm,
  ADD COLUMN IF NOT EXISTS category_hash BINARY(32) NULL COMMENT 'site+원문cat SHA-256' AFTER product_norm;

-- [2] 앱 backfill (SQL 아님)
-- POST /material/api/material/admin/backfill-category-norm
-- SELECT COUNT(*) FROM material WHERE category_hash IS NULL;  -- 0 확인 후 다음

-- [3] 002_material_category_norm_indexes.sql
CREATE UNIQUE INDEX uk_material_site_category_hash
  ON material (site_id, category_hash);

CREATE INDEX idx_material_site_c1norm_qty
  ON material (site_id, category1_norm, initial_qty);

CREATE INDEX idx_material_site_c1c2norm
  ON material (site_id, category1_norm, category2_norm(191));

CREATE INDEX idx_material_site_c1c2c3norm
  ON material (site_id, category1_norm(191), category2_norm(191), category3_norm(191));

-- [4] 003_site_exposure_permissions.sql
ALTER TABLE account_site
  ADD COLUMN IF NOT EXISTS can_view_price TINYINT(1) NOT NULL DEFAULT 1 COMMENT '단가·금액 조회(Lv4)' AFTER job;

ALTER TABLE account_team
  ADD COLUMN IF NOT EXISTS can_view_price TINYINT(1) NOT NULL DEFAULT 0 COMMENT '단가·금액 조회(Lv5)' AFTER job;

UPDATE account_site SET can_view_price = 1 WHERE role IN ('3', '4');
UPDATE account_team SET can_view_price = 0;

-- [5] 005_request_category_snapshot.sql
ALTER TABLE material_request
  ADD COLUMN IF NOT EXISTS category1_raw VARCHAR(255) NULL COMMENT '카테고리1 원문 스냅샷' AFTER category3,
  ADD COLUMN IF NOT EXISTS category2_raw VARCHAR(255) NULL COMMENT '카테고리2 원문 스냅샷' AFTER category1_raw,
  ADD COLUMN IF NOT EXISTS category3_raw VARCHAR(255) NULL COMMENT '카테고리3 원문 스냅샷' AFTER category2_raw,
  ADD COLUMN IF NOT EXISTS form_category1 VARCHAR(255) NULL COMMENT '카테고리1 폼 select 값' AFTER category3_raw,
  ADD COLUMN IF NOT EXISTS form_category2 VARCHAR(255) NULL COMMENT '카테고리2 폼 select 값' AFTER form_category1,
  ADD COLUMN IF NOT EXISTS form_category3 VARCHAR(255) NULL COMMENT '카테고리3 폼 select 값' AFTER form_category2;

ALTER TABLE purchase_request
  ADD COLUMN IF NOT EXISTS category1_raw VARCHAR(255) NULL COMMENT '카테고리1 원문 스냅샷' AFTER category3,
  ADD COLUMN IF NOT EXISTS category2_raw VARCHAR(255) NULL COMMENT '카테고리2 원문 스냅샷' AFTER category1_raw,
  ADD COLUMN IF NOT EXISTS category3_raw VARCHAR(255) NULL COMMENT '카테고리3 원문 스냅샷' AFTER category2_raw,
  ADD COLUMN IF NOT EXISTS form_category1 VARCHAR(255) NULL COMMENT '카테고리1 폼 select 값' AFTER category3_raw,
  ADD COLUMN IF NOT EXISTS form_category2 VARCHAR(255) NULL COMMENT '카테고리2 폼 select 값' AFTER form_category1,
  ADD COLUMN IF NOT EXISTS form_category3 VARCHAR(255) NULL COMMENT '카테고리3 폼 select 값' AFTER form_category2;

-- [6] WAR 배포
