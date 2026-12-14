-- Lv4/Lv5 노출 권한 (단가·금액 통합 + 엑셀)
-- Flyway 미사용 — DBeaver 등에서 수동 실행
-- 기존 DB에 구 컬럼이 있으면 V20260902_merge_price_permission.sql 실행

ALTER TABLE account_site
  ADD COLUMN IF NOT EXISTS can_view_price TINYINT(1) NOT NULL DEFAULT 1 COMMENT '단가·금액 조회(Lv4)' AFTER job,
  ADD COLUMN IF NOT EXISTS can_download_excel TINYINT(1) NOT NULL DEFAULT 1 COMMENT '엑셀 다운로드(Lv4)' AFTER can_view_price;

ALTER TABLE account_team
  ADD COLUMN IF NOT EXISTS can_view_price TINYINT(1) NOT NULL DEFAULT 0 COMMENT '단가·금액 조회(Lv5)' AFTER job,
  ADD COLUMN IF NOT EXISTS can_download_excel TINYINT(1) NOT NULL DEFAULT 0 COMMENT '엑셀 다운로드(Lv5)' AFTER can_view_price;

UPDATE account_site SET can_view_price = 1, can_download_excel = 1 WHERE role IN ('3', '4');
UPDATE account_team SET can_view_price = 0, can_download_excel = 0;
