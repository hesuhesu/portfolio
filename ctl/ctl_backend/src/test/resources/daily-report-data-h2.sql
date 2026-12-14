INSERT INTO daily_report_data (
    id,
    uploader_id,
    delivery_no,
    line_no,
    order_no,
    material_no,
    description,
    qty,
    uom,
    regist_by,
    update_by
) VALUES (
    1,
    2,
    '815864458',
    '10',
    '3511122079',
    '857-200768-001',
    'EXISTING ROW',
    1,
    'EA',
    2,
    2
);

ALTER TABLE daily_report_data ALTER COLUMN id RESTART WITH 2;
