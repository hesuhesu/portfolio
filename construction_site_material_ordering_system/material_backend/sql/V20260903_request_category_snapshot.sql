-- 요청 시점 카테고리 스냅샷: 원문(categoryN_raw) + 폼 select 값(form_categoryN)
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
