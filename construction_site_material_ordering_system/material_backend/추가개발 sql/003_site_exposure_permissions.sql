-- 003: Lv4/Lv5 노출 권한 — 단가·금액 통합 can_view_price
-- account_site Lv4 default ON / account_team Lv5 default OFF
-- (엑셀 다운로드 권한 컬럼은 사용하지 않음 — 006 참고)

ALTER TABLE account_site
  ADD COLUMN IF NOT EXISTS can_view_price TINYINT(1) NOT NULL DEFAULT 1 COMMENT '단가·금액 조회(Lv4)' AFTER job;

ALTER TABLE account_team
  ADD COLUMN IF NOT EXISTS can_view_price TINYINT(1) NOT NULL DEFAULT 0 COMMENT '단가·금액 조회(Lv5)' AFTER job;

UPDATE account_site SET can_view_price = 1 WHERE role IN ('3', '4');
UPDATE account_team SET can_view_price = 0;
