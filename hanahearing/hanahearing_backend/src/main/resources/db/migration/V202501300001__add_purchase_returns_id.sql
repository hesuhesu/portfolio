-- 반품 처리 완료 시 매입 차감용 purchase 행과 연결하기 위한 컬럼
ALTER TABLE purchase ADD COLUMN returns_id BIGINT NULL;
