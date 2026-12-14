-- 엑셀 다운로드 권한 제거: 모든 사용자 엑셀 다운로드 허용
ALTER TABLE account_site
  DROP COLUMN IF EXISTS can_download_excel;

ALTER TABLE account_team
  DROP COLUMN IF EXISTS can_download_excel;
