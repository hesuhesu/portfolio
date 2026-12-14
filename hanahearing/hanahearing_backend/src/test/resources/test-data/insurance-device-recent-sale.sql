-- DEVICE 타입 1차 미제출, 판매일로부터 1년 미만 테스트 데이터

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
VALUES (1000, 1, '김영희', '1975-05-15', 'F', '010-2345-6789', '서울시 서초구', 'N', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)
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
VALUES (2, 'TEST-DEVICE-002', '테스트 보청기', '테스트 제조사', 'DEVICE', 2000000, 'N', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)
ON CONFLICT (product_id) DO UPDATE SET
    product_code = EXCLUDED.product_code,
    product_name = EXCLUDED.product_name,
    manufacturer = EXCLUDED.manufacturer,
    product_type = EXCLUDED.product_type,
    price = EXCLUDED.price,
    delete_flag = EXCLUDED.delete_flag,
    update_dt = CURRENT_TIMESTAMP;

-- 6개월 전 판매 (1년 미만)
INSERT INTO sale (sale_id, franchise_id, customer_id, product_id, sale_date, sale_price, payment_status, delete_flag, create_dt, update_dt)
VALUES (200, 1, 1000, 2, DATEADD('MONTH', -6, CURRENT_DATE), 2000000, 'COMPLETED', 'N', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)
ON CONFLICT (sale_id) DO UPDATE SET
    franchise_id = EXCLUDED.franchise_id,
    customer_id = EXCLUDED.customer_id,
    product_id = EXCLUDED.product_id,
    sale_date = EXCLUDED.sale_date,
    sale_price = EXCLUDED.sale_price,
    payment_status = EXCLUDED.payment_status,
    delete_flag = EXCLUDED.delete_flag,
    update_dt = CURRENT_TIMESTAMP;

-- 테스트용 보험 문서 (1차 미제출)
INSERT INTO insurance_document (insurance_document_id, sale_id, customer_id, franchise_id, 
    submit_dt_1, submit_checked_1, submit_dt_2, submit_checked_2, 
    submit_dt_3, submit_checked_3, submit_dt_4, submit_checked_4,
    delete_flag, create_dt, update_dt)
VALUES (2, 200, 1000, 1, 
    NULL, NULL, NULL, NULL, 
    NULL, NULL, NULL, NULL,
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