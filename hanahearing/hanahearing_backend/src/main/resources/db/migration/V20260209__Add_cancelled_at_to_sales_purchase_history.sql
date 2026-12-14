-- 결제 취소 일시 컬럼 추가
ALTER TABLE sales_purchase_history
ADD COLUMN cancelled_at TIMESTAMP NULL DEFAULT NULL;

-- 컬럼 주석 추가 (PostgreSQL)
COMMENT ON COLUMN sales_purchase_history.cancelled_at IS '결제 취소 일시';

-- 조회 성능 최적화를 위한 인덱스 추가
CREATE INDEX idx_sales_purchase_history_cancelled_at ON sales_purchase_history(cancelled_at);
