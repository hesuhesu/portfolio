-- DEVICE 타입 1차 완료, 2차 미제출, 1차 제출일로부터 1년 이상 테스트 데이터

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
VALUES (1002, 1, '이정호', '1965-07-10', 'M', '010-4567-8901', '서울시 마포구', 'N', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)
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
VALUES (4, 'TEST-DEVICE-004', '테스트 보청기 스탠다드', '테스트 제조사', 'DEVICE', 1500000, 'N', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)
ON CONFLICT (product_id) DO UPDATE SET
    product_code = EXCLUDED.product_code,
    product_name = EXCLUDED.product_name,
    manufacturer = EXCLUDED.manufacturer,
    product_type = EXCLUDED.product_type,
    price = EXCLUDED.price,
    delete_flag = EXCLUDED.delete_flag,
    update_dt = CURRENT_TIMESTAMP;

-- 25개월 전 판매
INSERT INTO sale (sale_id, franchise_id, customer_id, product_id, sale_date, sale_price, payment_status, delete_flag, create_dt, update_dt)
VALUES (400, 1, 1002, 4, DATEADD('MONTH', -25, CURRENT_DATE), 1500000, 'COMPLETED', 'N', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)
ON CONFLICT (sale_id) DO UPDATE SET
    franchise_id = EXCLUDED.franchise_id,
    customer_id = EXCLUDED.customer_id,
    product_id = EXCLUDED.product_id,
    sale_date = EXCLUDED.sale_date,
    sale_price = EXCLUDED.sale_price,
    payment_status = EXCLUDED.payment_status,
    delete_flag = EXCLUDED.delete_flag,
    update_dt = CURRENT_TIMESTAMP;

-- 테스트용 보험 문서 (1차 완료, 2차 미제출, 1차 제출일로부터 13개월 경과)
INSERT INTO insurance_document (insurance_document_id, sale_id, customer_id, franchise_id, 
    submit_dt_1, submit_checked_1, submit_dt_2, submit_checked_2, 
    submit_dt_3, submit_checked_3, submit_dt_4, submit_checked_4,
    delete_flag, create_dt, update_dt)
VALUES (4, 400, 1002, 1, 
    DATEADD('MONTH', -13, CURRENT_DATE), 'Y', NULL, NULL, 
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