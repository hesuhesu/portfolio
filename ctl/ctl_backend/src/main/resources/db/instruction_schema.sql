-- 업체관리 요청사항(지시사항) — instruction 테이블 스키마 정비
-- 기존 upload_date / member_id 컬럼이 있는 레거시 환경은 수동 점검 후 적용

ALTER TABLE instruction
    ADD COLUMN IF NOT EXISTS author VARCHAR(255);

ALTER TABLE instruction
    ADD COLUMN IF NOT EXISTS created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP;

ALTER TABLE instruction
    ADD COLUMN IF NOT EXISTS updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP;

ALTER TABLE instruction
    ADD COLUMN IF NOT EXISTS created_by BIGINT;

ALTER TABLE instruction
    ADD COLUMN IF NOT EXISTS updated_by BIGINT;

UPDATE instruction
SET author = COALESCE(author, '')
WHERE author IS NULL;

UPDATE instruction
SET created_at = COALESCE(created_at, CURRENT_TIMESTAMP)
WHERE created_at IS NULL;

UPDATE instruction
SET updated_at = COALESCE(updated_at, CURRENT_TIMESTAMP)
WHERE updated_at IS NULL;
