-- Test data setup for insurance module tests
-- This file provides minimal test data needed for the insurance tests

-- Clean up existing test data (if any)
DELETE FROM insurance_device_file WHERE insurance_device_id IN (1, 999, 99999);
DELETE FROM insurance_device WHERE insurance_device_id IN (1, 999, 99999);
DELETE FROM user_franchise WHERE user_id IN (15, 99);
DELETE FROM franchise WHERE franchise_id IN (1, 4, 8, 9999);
DELETE FROM "user" WHERE user_id IN (15, 99);
DELETE FROM product WHERE product_id IN (1);
DELETE FROM manufacturer WHERE manufacturer_id IN (1);

-- Insert test franchises
-- Note: Using correct column names based on Franchise entity
INSERT INTO franchise (franchise_id, center_name, franchise_code, name, phone, registration_number, is_deleted)
VALUES 
(1, '테스트센터1', 'G', '가맹점주1', '010-1111-1111', '123-45-67890', false),
(4, '테스트센터4', 'G', '가맹점주4', '010-4444-4444', '123-45-67894', false),
(8, '테스트센터8', 'G', '가맹점주8', '010-8888-8888', '123-45-67898', false),
(9999, '테스트센터9999', 'S', '가맹점주9999', '010-9999-9999', '999-99-99999', false)
ON CONFLICT (franchise_id) DO UPDATE SET
    center_name = EXCLUDED.center_name,
    franchise_code = EXCLUDED.franchise_code,
    name = EXCLUDED.name,
    phone = EXCLUDED.phone,
    registration_number = EXCLUDED.registration_number,
    is_deleted = EXCLUDED.is_deleted;

-- Insert test users
-- Note: User entity uses separate user_franchise table for franchise relationship
INSERT INTO "user" (user_id, login_id, password, name, email, mobile_phone, role, status, is_deleted, registered_at, updated_at)
VALUES 
(15, 'testuserSTORE', 'password', '테스트2', 'test3@example.com', '010-1234-5678', '2', 'A', false, now(), now()),
(99, 'testuserOTHER', 'password', '테스트고객', 'testother@example.com', '010-9999-9999', '3', 'A', false, now(), now())
ON CONFLICT (user_id) DO UPDATE SET
    login_id = EXCLUDED.login_id,
    password = EXCLUDED.password,
    name = EXCLUDED.name,
    email = EXCLUDED.email,
    mobile_phone = EXCLUDED.mobile_phone,
    role = EXCLUDED.role,
    status = EXCLUDED.status,
    is_deleted = EXCLUDED.is_deleted,
    updated_at = now();

-- Insert user-franchise relationships
INSERT INTO user_franchise (user_id, franchise_id)
VALUES 
(15, 1), (15, 4), (15, 8), (15, 9999),
(99, 1)
ON CONFLICT (user_id, franchise_id) DO NOTHING;

-- Insert test insurance devices
-- Note: InsuranceDevice entity only has insuranceDeviceId, saleId, customerId
INSERT INTO insurance_device (insurance_device_id, sale_id, customer_id, created_at, updated_at)
VALUES 
(1, 1, 1, now(), now()),
(999, 999, 999, now(), now()),
(99999, 99999, 99999, now(), now())
ON CONFLICT (insurance_device_id) DO UPDATE SET
    sale_id = EXCLUDED.sale_id,
    customer_id = EXCLUDED.customer_id,
    updated_at = now();

-- Insert test manufacturer data
-- Note: Checking actual manufacturer table structure from mapper
INSERT INTO manufacturer (manufacturer_id, manufacturer_name, is_deleted)
VALUES 
(1, '테스트제조사1', false)
ON CONFLICT (manufacturer_id) DO UPDATE SET
    manufacturer_name = EXCLUDED.manufacturer_name,
    is_deleted = EXCLUDED.is_deleted;

-- Insert test product data
-- Note: Product entity has productId, categoryId, productName, productCode, manufacturerId, etc.
INSERT INTO product (product_id, category_id, product_name, product_name_kor, product_code, manufacturer_id, available, deleted, registered_at, updated_at)
VALUES 
(1, 1, 'Test Product 1', '테스트제품1', 'TEST001', 1, true, false, now(), now())
ON CONFLICT (product_id) DO UPDATE SET
    category_id = EXCLUDED.category_id,
    product_name = EXCLUDED.product_name,
    product_name_kor = EXCLUDED.product_name_kor,
    product_code = EXCLUDED.product_code,
    manufacturer_id = EXCLUDED.manufacturer_id,
    available = EXCLUDED.available,
    deleted = EXCLUDED.deleted,
    updated_at = now();