-- 001: 자재 카테고리 norm/hash 컬럼 추가
-- 다음: backfill API → 002 인덱스

ALTER TABLE material
  ADD COLUMN IF NOT EXISTS category1_norm VARCHAR(512) NULL COMMENT 'cat1 정규화' AFTER category3,
  ADD COLUMN IF NOT EXISTS category2_norm VARCHAR(512) NULL COMMENT 'cat2 정규화' AFTER category1_norm,
  ADD COLUMN IF NOT EXISTS category3_norm VARCHAR(512) NULL COMMENT 'cat3 정규화' AFTER category2_norm,
  ADD COLUMN IF NOT EXISTS product_norm VARCHAR(1536) NULL COMMENT 'norm1|norm2|norm3' AFTER category3_norm,
  ADD COLUMN IF NOT EXISTS category_hash BINARY(32) NULL COMMENT 'site+원문cat SHA-256' AFTER product_norm;
