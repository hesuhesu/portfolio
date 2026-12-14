-- 팩스 적합차수 통합테스트용 데이터 설정

-- 테스트용 사용자 데이터 (도메인 클래스 User와 매핑, 실제 로그인 가능한 계정 - 패스워드: 1234)
INSERT INTO "user" (user_id, login_id, password, name, mobile_phone, role, status, registered_at, updated_at) VALUES
(13001, 'testuserHQ', '$2a$10$VbZVgFAQNQPKjPbQ7TqGsO9pTHUHOKGlf2qJM.bdfP/iW7G9b6c9e', '본부 테스트 사용자', '010-1234-1234','1', 'A', CURRENT_DATE, CURRENT_DATE),
(13002, 'testuserSTORE', '$2a$10$VbZVgFAQNQPKjPbQ7TqGsO9pTHUHOKGlf2qJM.bdfP/iW7G9b6c9e', '가맹점 테스트 사용자', '010-1234-1234','2', 'A', CURRENT_DATE, CURRENT_DATE),
(13003, 'limiteduser', '$2a$10$test.password.hash', '제한 사용자', '010-1234-1234','3', 'A', CURRENT_DATE, CURRENT_DATE)
ON CONFLICT (user_id) DO UPDATE SET
    login_id = EXCLUDED.login_id,
    password = EXCLUDED.password,
    name = EXCLUDED.name,
    mobile_phone = EXCLUDED.mobile_phone,
    role = EXCLUDED.role,
    status = EXCLUDED.status,
    updated_at = CURRENT_DATE;


-- 테스트용 가맹점 데이터 (도메인 클래스 Franchise와 매핑)
INSERT INTO franchise (franchise_id, center_name, registration_number, name, phone, address1, is_deleted) VALUES 
(2001, '테스트 가맹점 A', '123-45-67890', '대표자A', '02-1234-5678', '서울시 강남구 테스트동 123', false),
(2002, '테스트 가맹점 B', '123-45-67891', '대표자B', '02-1234-5679', '서울시 서초구 테스트동 124', false)
ON CONFLICT (franchise_id) DO UPDATE SET
    center_name = EXCLUDED.center_name,
    registration_number = EXCLUDED.registration_number,
    name = EXCLUDED.name,
    phone = EXCLUDED.phone,
    address1 = EXCLUDED.address1,
    is_deleted = EXCLUDED.is_deleted;

-- 테스트용 고객 데이터 (도메인 클래스 Customer와 매핑)
INSERT INTO customer (customer_id, name, birth, gender, franchise_id, type, is_active) VALUES 
(4001, '테스트 고객 A', '1980-01-01', '1', 2001, '1', true),
(4002, '테스트 고객 B', '1985-05-15', '2', 2001, '1', true),
(4003, '테스트 고객 C', '1990-10-30', '1', 2002, '1', true)
ON CONFLICT (customer_id) DO UPDATE SET
    name = EXCLUDED.name,
    birth = EXCLUDED.birth,
    gender = EXCLUDED.gender,
    franchise_id = EXCLUDED.franchise_id,
    type = EXCLUDED.type,
    is_active = EXCLUDED.is_active;

-- 테스트용 판매 데이터 (도메인 클래스 Sale와 매핑, 1년 이상 전 구매일로 설정하여 1차 적합 가능하도록)
INSERT INTO sale (sale_id, customer_id, franchise_id, sale_date, sale_status, created_date) VALUES 
(5001, 4001, 2001, CURRENT_TIMESTAMP - INTERVAL '1 year 6 months', 'PAID', CURRENT_TIMESTAMP - INTERVAL '1 year 6 months'),
(5002, 4002, 2001, CURRENT_TIMESTAMP - INTERVAL '6 months', 'PAID', CURRENT_TIMESTAMP - INTERVAL '6 months'),
(5003, 4003, 2002, CURRENT_TIMESTAMP - INTERVAL '2 years', 'PAID', CURRENT_TIMESTAMP - INTERVAL '2 years')
ON CONFLICT (sale_id) DO UPDATE SET
    customer_id = EXCLUDED.customer_id,
    franchise_id = EXCLUDED.franchise_id,
    sale_date = EXCLUDED.sale_date,
    sale_status = EXCLUDED.sale_status,
    created_date = EXCLUDED.created_date;

-- 테스트용 보험 부품 데이터 (도메인 클래스 InsuranceAccessory와 매핑)
INSERT INTO insurance_accessory (insurance_accessory_id, sale_id, customer_id, created_at, updated_at) VALUES 
(1001, 5001, 4001, CURRENT_TIMESTAMP - INTERVAL '1 year 6 months', CURRENT_TIMESTAMP - INTERVAL '1 year 6 months'),
(1002, 5002, 4002, CURRENT_TIMESTAMP - INTERVAL '6 months', CURRENT_TIMESTAMP - INTERVAL '6 months'),
(1003, 5003, 4003, CURRENT_TIMESTAMP - INTERVAL '2 years', CURRENT_TIMESTAMP - INTERVAL '2 years')
ON CONFLICT (insurance_accessory_id) DO UPDATE SET
    sale_id = EXCLUDED.sale_id,
    customer_id = EXCLUDED.customer_id,
    created_at = EXCLUDED.created_at,
    updated_at = EXCLUDED.updated_at;

-- 테스트용 기존 팩스 로그 (도메인 클래스 FaxFittingOrderLog와 매핑, ID 1003은 1차 적합 완료 상태로 설정)
INSERT INTO fax_fitting_order_log (fax_fitting_order_log_id, sale_id, insurance_accessory_id, fitting_order, franchise_id, send_key, file_keys, file_count, status, transmitted_at, created_at) VALUES 
(1, 5003, 1003, 1, 2002, 'EXISTING-SEND-KEY-001', 'existing_file_1.pdf,existing_file_2.pdf', 2, 'COMPLETED', CURRENT_TIMESTAMP - INTERVAL '6 months', CURRENT_TIMESTAMP - INTERVAL '6 months')
ON CONFLICT (fax_fitting_order_log_id) DO UPDATE SET
    sale_id = EXCLUDED.sale_id,
    insurance_accessory_id = EXCLUDED.insurance_accessory_id,
    fitting_order = EXCLUDED.fitting_order,
    franchise_id = EXCLUDED.franchise_id,
    send_key = EXCLUDED.send_key,
    file_keys = EXCLUDED.file_keys,
    file_count = EXCLUDED.file_count,
    status = EXCLUDED.status,
    transmitted_at = EXCLUDED.transmitted_at,
    created_at = EXCLUDED.created_at;

-- 테스트용 가맹점-사용자 관계 설정 (franchise_user 테이블이 있는 경우)
-- INSERT INTO franchise_user (franchise_id, user_id, role, created_at) VALUES 
-- (2001, 3001, 'ADMIN', CURRENT_TIMESTAMP),
-- (2001, 3003, 'MANAGER', CURRENT_TIMESTAMP),
-- (2002, 3001, 'ADMIN', CURRENT_TIMESTAMP);

-- 코멘트: 
-- - ID 1001: 1년 6개월 전 구매, 1차 적합 전송 가능 상태
-- - ID 1002: 6개월 전 구매, 1차 적합 전송 불가 상태 (1년 미경과)  
-- - ID 1003: 2년 전 구매, 1차 적합 완료, 2차 적합 전송 가능 상태