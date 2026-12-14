-- 002: 자재 카테고리 UK·인덱스
-- 전제: 001 실행 완료, backfill 완료(또는 material 0건)
-- ER_DUP_KEYNAME: 이미 있으면 스킵
-- idx_material_site_c1c2norm / c1c2c3norm: 키 길이 오류 시 prefix 버전 사용

CREATE UNIQUE INDEX uk_material_site_category_hash
  ON material (site_id, category_hash);

CREATE INDEX idx_material_site_c1norm_qty
  ON material (site_id, category1_norm, initial_qty);

CREATE INDEX idx_material_site_c1c2norm
  ON material (site_id, category1_norm, category2_norm(191));

CREATE INDEX idx_material_site_c1c2c3norm
  ON material (site_id, category1_norm(191), category2_norm(191), category3_norm(191));

-- hash NOT NULL 전환은 backfill·UK 안정화 후 별도 추가
-- ALTER TABLE material MODIFY category_hash BINARY(32) NOT NULL;
