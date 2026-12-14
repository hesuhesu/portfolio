-- 원본 데이터 비교 API 테스트 시드

INSERT INTO shipping_documents (id, file_url, file_name, ocr_status, identify_key, type) VALUES
(1, '/files/bl.pdf', 'bl.pdf', 1, 'doc-bl-001', 'BL'),
(2, '/files/inv.pdf', 'inv.pdf', 1, 'doc-inv-001', 'INV'),
(3, '/files/pl.pdf', 'pl.pdf', 1, 'doc-pl-001', 'PL');

INSERT INTO company (id, name, code, member_id, business_number) VALUES
(1, '테스트수입자', 'CO-001', 2, '1234567890');

INSERT INTO progress_status (
    id, invoice_no, bill_of_landing_number, company_id, company_name,
    risk_score, degree, status, validation_datetime, uploader_id
) VALUES (
    1, 'INV-TEST-001', 'BL-TEST-001', 1, '테스트수입자',
    10.00, 'D1', 'WAITING', TIMESTAMP '2026-06-01 10:00:00', 2
);

INSERT INTO bill_of_landing_ocr (
    id, invoice_no, bl_no, pieces, type, shipping_documents_id
) VALUES (
    1, 'INV-TEST-001', 'BL-TEST-001', '75', 'AWB', 1
);

INSERT INTO packing_list_ocr (id, invoice_no, pieces, shipping_documents_id) VALUES
(1, 'INV-TEST-001', '40', 3),
(2, 'INV-TEST-001', '35', 3);

INSERT INTO invoice_ocr (
    id, invoice_no, invoice_total, exporter, shipping_documents_id
) VALUES (
    1, 'INV-TEST-001', '1500.00', 'Exporter A', 2
);

INSERT INTO invoice_ocr_material (
    id, invoice_ocr_id, material_no, quantity, uom, unit_price, extended_price, coo, hs_code, line_no
) VALUES
(1, 1, 'MAT-001', '10', 'EA', '100.00', '1000.00', 'KR', '8471.30', '10'),
(2, 1, 'MAT-002', '5', 'EA', '100.00', '500.00', 'US', '8471.41', '20');

INSERT INTO daily_report_data (
    id, uploader_id, delivery_no, line_no, material_no, qty, uom,
    unit_price, extended_price, coo, hts, track_number, regist_by, update_by
) VALUES
(10, 2, 'INV-TEST-001', '10', 'MAT-001', 10, 'EA', 100.00, 1000.00, 'KR', '8471.30', 'BL-TEST-001', 2, 2),
(11, 2, 'INV-TEST-001', '20', 'MAT-002', 5, 'EA', 100.00, 500.00, 'US', '8471.41', 'BL-TEST-001', 2, 2);

INSERT INTO part_master (
    id, company_id, status, created_by, updated_by
) VALUES
(1, 1, '1', 2, 2);

ALTER TABLE shipping_documents ALTER COLUMN id RESTART WITH 10;
ALTER TABLE company ALTER COLUMN id RESTART WITH 10;
ALTER TABLE progress_status ALTER COLUMN id RESTART WITH 10;
ALTER TABLE bill_of_landing_ocr ALTER COLUMN id RESTART WITH 10;
ALTER TABLE packing_list_ocr ALTER COLUMN id RESTART WITH 10;
ALTER TABLE invoice_ocr ALTER COLUMN id RESTART WITH 10;
ALTER TABLE invoice_ocr_material ALTER COLUMN id RESTART WITH 10;
ALTER TABLE daily_report_data ALTER COLUMN id RESTART WITH 20;
ALTER TABLE part_master ALTER COLUMN id RESTART WITH 10;
