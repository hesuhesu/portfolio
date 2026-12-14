-- 자재 카테고리 norm/hash — 빈 DB(또는 material·요청 전부 삭제 후) 일괄 적용
-- DBeaver에서 순서대로 실행

-- 1) 컬럼 추가 (이미 있으면 IF NOT EXISTS 로 스킵)
ALTER TABLE material
  ADD COLUMN IF NOT EXISTS category1_norm VARCHAR(512) NULL COMMENT 'cat1 정규화' AFTER category3,
  ADD COLUMN IF NOT EXISTS category2_norm VARCHAR(512) NULL COMMENT 'cat2 정규화' AFTER category1_norm,
  ADD COLUMN IF NOT EXISTS category3_norm VARCHAR(512) NULL COMMENT 'cat3 정규화' AFTER category2_norm,
  ADD COLUMN IF NOT EXISTS product_norm VARCHAR(1536) NULL COMMENT 'norm1|norm2|norm3' AFTER category3_norm,
  ADD COLUMN IF NOT EXISTS category_hash BINARY(32) NULL COMMENT 'site+원문cat SHA-256' AFTER product_norm;

-- 2) UK·인덱스 (material 행 0건이면 backfill 생략 가능)
--    기존 인덱스명 충돌 시 DROP INDEX 후 재실행
CREATE UNIQUE INDEX uk_material_site_category_hash
  ON material (site_id, category_hash);

CREATE INDEX idx_material_site_c1norm_qty
  ON material (site_id, category1_norm, initial_qty);

CREATE INDEX idx_material_site_c1c2norm
  ON material (site_id, category1_norm, category2_norm);

CREATE INDEX idx_material_site_c1c2c3norm
  ON material (site_id, category1_norm, category2_norm, category3_norm);

-- 3) NOT NULL — 첫 업로드 전에는 nullable 유지해도 됨.
--    운영 WAR( hash upsert ) 배포 후 첫 material INSERT 시 hash가 채워짐.
-- ALTER TABLE material MODIFY category_hash BINARY(32) NOT NULL;
