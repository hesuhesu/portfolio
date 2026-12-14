-- 자재 카테고리 원문·정규화·해시 (Phase 1 DDL)
-- 실행 순서: Step A → WAR backfill → Step C
-- Flyway 미사용 — DBeaver 등에서 수동 실행

-- Step A: nullable 컬럼 추가
ALTER TABLE material
  ADD COLUMN IF NOT EXISTS category1_norm VARCHAR(512) NULL COMMENT 'cat1 정규화' AFTER category3,
  ADD COLUMN IF NOT EXISTS category2_norm VARCHAR(512) NULL COMMENT 'cat2 정규화' AFTER category1_norm,
  ADD COLUMN IF NOT EXISTS category3_norm VARCHAR(512) NULL COMMENT 'cat3 정규화' AFTER category2_norm,
  ADD COLUMN IF NOT EXISTS product_norm VARCHAR(1536) NULL COMMENT 'norm1|norm2|norm3' AFTER category3_norm,
  ADD COLUMN IF NOT EXISTS category_hash BINARY(32) NULL COMMENT 'site+원문cat SHA-256' AFTER product_norm;

-- Step B: POST /api/material/admin/backfill-category-norm (앱 배치) 완료 후 Step C 실행

-- Step C: 제약·인덱스 (backfill·중복 검사 후)
-- ALTER TABLE material MODIFY category_hash BINARY(32) NOT NULL;
-- CREATE UNIQUE INDEX uk_material_site_category_hash ON material (site_id, category_hash);
-- CREATE INDEX idx_material_site_c1norm_qty ON material (site_id, category1_norm, initial_qty);
-- CREATE INDEX idx_material_site_c1c2norm ON material (site_id, category1_norm, category2_norm);
-- CREATE INDEX idx_material_site_c1c2c3norm ON material (site_id, category1_norm, category2_norm, category3_norm);
