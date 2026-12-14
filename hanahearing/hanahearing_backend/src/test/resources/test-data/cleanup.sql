-- 팩스 적합차수 테스트 데이터 정리 스크립트

-- 테스트 데이터 삭제 (외래키 순서 고려, 수정된 컬럼명 적용)
DELETE FROM fax_fitting_order_log WHERE insurance_accessory_id IN (1001, 1002, 1003);
DELETE FROM fax_resend_log WHERE insurance_accessory_id IN (1001, 1002, 1003);
DELETE FROM insurance_accessory WHERE insurance_accessory_id IN (1001, 1002, 1003);
DELETE FROM sale WHERE sale_id IN (5001, 5002, 5003);
DELETE FROM franchise WHERE franchise_id IN (2001, 2002);
DELETE FROM "user" WHERE user_id IN (13001, 13002, 13003);
-- DELETE FROM customer WHERE customer_id IN (4001, 4002, 4003);

-- 테스트용 시퀀스 리셋 (필요시)
-- ALTER SEQUENCE insurance_accessory_id_seq RESTART WITH 1000;
-- ALTER SEQUENCE fax_fitting_order_log_id_seq RESTART WITH 1000;