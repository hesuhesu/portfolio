-- ACCESSORY 타입 팩스 전송 테스트를 위한 데이터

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
VALUES (1000, 1, '홍길동', '1980-01-01', 'M', '010-1234-5678', '서울시 강남구', 'N', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)
ON CONFLICT (customer_id) DO UPDATE SET
    franchise_id = EXCLUDED.franchise_id,
    customer_name = EXCLUDED.customer_name,
    birth_date = EXCLUDED.birth_date,
    gender = EXCLUDED.gender,
    phone = EXCLUDED.phone,
    address = EXCLUDED.address,
    delete_flag = EXCLUDED.delete_flag,
    update_dt = CURRENT_TIMESTAMP;

-- 테스트용 제품
INSERT INTO product (product_id, product_code, product_name, manufacturer, product_type, price, delete_flag, create_dt, update_dt)
VALUES (1, 'TEST-ACC-001', '테스트 액세서리', '테스트 제조사', 'ACCESSORY', 100000, 'N', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)
ON CONFLICT (product_id) DO UPDATE SET
    product_code = EXCLUDED.product_code,
    product_name = EXCLUDED.product_name,
    manufacturer = EXCLUDED.manufacturer,
    product_type = EXCLUDED.product_type,
    price = EXCLUDED.price,
    delete_flag = EXCLUDED.delete_flag,
    update_dt = CURRENT_TIMESTAMP;

-- 테스트용 판매
INSERT INTO sale (sale_id, franchise_id, customer_id, product_id, sale_date, sale_price, payment_status, delete_flag, create_dt, update_dt)
VALUES (100, 1, 1000, 1, DATEADD('MONTH', -6, CURRENT_DATE), 100000, 'COMPLETED', 'N', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)
ON CONFLICT (sale_id) DO UPDATE SET
    franchise_id = EXCLUDED.franchise_id,
    customer_id = EXCLUDED.customer_id,
    product_id = EXCLUDED.product_id,
    sale_date = EXCLUDED.sale_date,
    sale_price = EXCLUDED.sale_price,
    payment_status = EXCLUDED.payment_status,
    delete_flag = EXCLUDED.delete_flag,
    update_dt = CURRENT_TIMESTAMP;

-- 테스트용 보험 액세서리 문서
INSERT INTO insurance_accessory (insurance_accessory_id, sale_id, customer_id, franchise_id, submit_dt, submit_checked, delete_flag, create_dt, update_dt)
VALUES (1, 100, 1000, 1, NULL, NULL, 'N', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)
ON CONFLICT (insurance_accessory_id) DO UPDATE SET
    sale_id = EXCLUDED.sale_id,
    customer_id = EXCLUDED.customer_id,
    franchise_id = EXCLUDED.franchise_id,
    submit_dt = EXCLUDED.submit_dt,
    submit_checked = EXCLUDED.submit_checked,
    delete_flag = EXCLUDED.delete_flag,
    update_dt = CURRENT_TIMESTAMP;