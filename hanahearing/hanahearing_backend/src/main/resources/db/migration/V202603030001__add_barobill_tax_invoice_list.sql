-- 바로빌 세금계산서 목록 캐시 테이블 (기간별 목록 API 성공 시 저장, 목록 조회 시 DB 사용)
CREATE TABLE IF NOT EXISTS barobill_tax_invoice_list (
    id BIGSERIAL PRIMARY KEY,
    barobill_corp_num VARCHAR(20) NOT NULL,
    list_type SMALLINT NOT NULL,
    mgt_key VARCHAR(100) NOT NULL,
    issue_dt VARCHAR(20),
    write_date VARCHAR(20),
    invoicee_corp_name VARCHAR(200),
    payload JSONB,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT uq_barobill_tax_invoice_list UNIQUE (barobill_corp_num, list_type, mgt_key)
);

CREATE INDEX IF NOT EXISTS idx_barobill_tax_invoice_list_lookup
    ON barobill_tax_invoice_list (barobill_corp_num, list_type, issue_dt, write_date);

COMMENT ON TABLE barobill_tax_invoice_list IS '바로빌 세금계산서 기간별 목록 캐시';
COMMENT ON COLUMN barobill_tax_invoice_list.barobill_corp_num IS '사업자번호(하이픈 제거)';
COMMENT ON COLUMN barobill_tax_invoice_list.list_type IS '1=매출, 2=매입';
COMMENT ON COLUMN barobill_tax_invoice_list.mgt_key IS '세금계산서 관리키';
COMMENT ON COLUMN barobill_tax_invoice_list.issue_dt IS '발행일자(API 형식)';
COMMENT ON COLUMN barobill_tax_invoice_list.write_date IS '작성일자(API 형식)';
COMMENT ON COLUMN barobill_tax_invoice_list.invoicee_corp_name IS '수취자 상호(가맹점 필터용)';
COMMENT ON COLUMN barobill_tax_invoice_list.payload IS 'API 응답 항목 전체(SimpleTaxInvoiceEx) JSON';
