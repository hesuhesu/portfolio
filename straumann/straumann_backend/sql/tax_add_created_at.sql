-- tax 테이블 등록일시(created_at) 컬럼 추가
-- 적용: MariaDB / MySQL

ALTER TABLE tax
    ADD COLUMN created_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP COMMENT '등록일시'
    AFTER tax_amount;

-- 기존 데이터: 작성일자 기준 00:00:00으로 보정 (없으면 현재 시각)
UPDATE tax
SET created_at = COALESCE(TIMESTAMP(invoice_date, '00:00:00'), CURRENT_TIMESTAMP)
WHERE created_at IS NULL;
