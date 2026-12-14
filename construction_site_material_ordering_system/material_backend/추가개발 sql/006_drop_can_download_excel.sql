-- 006: [조건부] can_download_excel 컬럼 제거
-- 엑셀 다운로드는 전 사용자 허용 — 앱에서 can_download_excel 미사용
-- 003(구버전)으로 can_download_excel 이 추가된 DB에서만 실행
-- 신규 003(최종)만 실행한 DB는 스킵

ALTER TABLE account_site
  DROP COLUMN IF EXISTS can_download_excel;

ALTER TABLE account_team
  DROP COLUMN IF EXISTS can_download_excel;
