-- DEVICE 타입 4차까지 모두 완료된 테스트 데이터

-- 테스트용 가맹점
INSERT INTO franchise (franchise_id, franchise_name, business_number, address, phone, delete_flag, create_dt, update_dt)
VALUES (1, '테스트 가맹점', '123-45-67890', '서울시 강남구', '02-1234-5678', 'N', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)
ON CONFLICT (franchise_id) DO UPDATE SET
    franchise_name = EXCLUDED.franchise_name,
    business_number = EXCLUDED.business_number,
    address = EXCLUDED.address,
    phone = EXCLUDED.phone,
    delete_flag = EXCLUDED.delete_flag,
    update_dt = CURRENT_TIMESTAMP;

-- 테스트용 고객
INSERT INTO customer (customer_id, franchise_id, customer_name, birth_date, gender, phone, address, delete_flag, create_dt, update_dt)
VALUES (1003, 1, '최수진', '1978-03-20', 'F', '010-5678-9012', '서울시 강동구', 'N', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)
ON CONFLICT (customer_id) DO UPDATE SET
    franchise_id = EXCLUDED.franchise_id,
    customer_name = EXCLUDED.customer_name,
    birth_date = EXCLUDED.birth_date,
    gender = EXCLUDED.gender,
    phone = EXCLUDED.phone,
    address = EXCLUDED.address,
    delete_flag = EXCLUDED.delete_flag,
    update_dt = CURRENT_TIMESTAMP;

-- 테스트용 보청기 제품
INSERT INTO product (product_id, product_code, product_name, manufacturer, product_type, price, delete_flag, create_dt, update_dt)
VALUES (5, 'TEST-DEVICE-005', '테스트 보청기 럭셔리', '테스트 제조사', 'DEVICE', 4000000, 'N', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)
ON CONFLICT (product_id) DO UPDATE SET
    product_code = EXCLUDED.product_code,
    product_name = EXCLUDED.product_name,
    manufacturer = EXCLUDED.manufacturer,
    product_type = EXCLUDED.product_type,
    price = EXCLUDED.price,
    delete_flag = EXCLUDED.delete_flag,
    update_dt = CURRENT_TIMESTAMP;

-- 50개월 전 판매
INSERT INTO sale (sale_id, franchise_id, customer_id, product_id, sale_date, sale_price, payment_status, delete_flag, create_dt, update_dt)
VALUES (500, 1, 1003, 5, DATEADD('MONTH', -50, CURRENT_DATE), 4000000, 'COMPLETED', 'N', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)
ON CONFLICT (sale_id) DO UPDATE SET
    franchise_id = EXCLUDED.franchise_id,
    customer_id = EXCLUDED.customer_id,
    product_id = EXCLUDED.product_id,
    sale_date = EXCLUDED.sale_date,
    sale_price = EXCLUDED.sale_price,
    payment_status = EXCLUDED.payment_status,
    delete_flag = EXCLUDED.delete_flag,
    update_dt = CURRENT_TIMESTAMP;

-- 테스트용 보험 문서 (4차까지 모두 완료)
INSERT INTO insurance_document (insurance_document_id, sale_id, customer_id, franchise_id, 
    submit_dt_1, submit_checked_1, submit_dt_2, submit_checked_2, 
    submit_dt_3, submit_checked_3, submit_dt_4, submit_checked_4,
    delete_flag, create_dt, update_dt)
VALUES (6, 500, 1003, 1, 
    DATEADD('MONTH', -49, CURRENT_DATE), 'Y', DATEADD('MONTH', -37, CURRENT_DATE), 'Y', 
    DATEADD('MONTH', -25, CURRENT_DATE), 'Y', DATEADD('MONTH', -13, CURRENT_DATE), 'Y',
    'N', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)
ON CONFLICT (insurance_document_id) DO UPDATE SET
    sale_id = EXCLUDED.sale_id,
    customer_id = EXCLUDED.customer_id,
    franchise_id = EXCLUDED.franchise_id,
    submit_dt_1 = EXCLUDED.submit_dt_1,
    submit_checked_1 = EXCLUDED.submit_checked_1,
    submit_dt_2 = EXCLUDED.submit_dt_2,
    submit_checked_2 = EXCLUDED.submit_checked_2,
    submit_dt_3 = EXCLUDED.submit_dt_3,
    submit_checked_3 = EXCLUDED.submit_checked_3,
    submit_dt_4 = EXCLUDED.submit_dt_4,
    submit_checked_4 = EXCLUDED.submit_checked_4,
    delete_flag = EXCLUDED.delete_flag,
    update_dt = CURRENT_TIMESTAMP;