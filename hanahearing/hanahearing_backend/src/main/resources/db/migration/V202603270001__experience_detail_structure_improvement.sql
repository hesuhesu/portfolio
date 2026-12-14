-- =============================================================================
-- experience_detail 구조 개선 (sale_detail 구조와 통일)
-- =============================================================================
-- 목적:
--   - customer_hearing_aid 조회 시 체험 판매 건의 warrantyPeriod, pay_amount가 null로
--     표시되는 문제 해결
--   - experience_detail.pay_amount 의미를 선수금 → 판매가로 변경 (sale_detail과 통일)
--   - serial_number 컬럼 제거 (inventory JOIN으로 대체, sale_detail과 구조 통일)
-- =============================================================================

-- =============================================================================
-- Step 1-A: DDL — 신규 컬럼 추가 (코드 배포 전 실행)
-- serial_number는 코드 배포 완료 후 Step 1-C에서 DROP
-- =============================================================================

ALTER TABLE experience_detail ADD COLUMN IF NOT EXISTS warranty_period INTEGER;
ALTER TABLE experience_detail ADD COLUMN IF NOT EXISTS tax_type VARCHAR(10);

-- =============================================================================
-- Step 1-B: 기존 데이터 마이그레이션
-- =============================================================================

-- [사전 확인] 판매 완료 건 중 sale_amount NULL인 건 확인 (0이어야 안전)
-- SELECT COUNT(*), SUM(CASE WHEN sale_amount IS NULL THEN 1 ELSE 0 END) AS null_count
-- FROM experience
-- WHERE sale_at IS NOT NULL;

-- 1. warranty_period, tax_type 채우기
--    warranty_period: product_hearing_aid_detail 테이블 (보청기 아닌 품목은 NULL 유지)
--    tax_type: product 테이블
UPDATE experience_detail ed
SET warranty_period = phad.warranty_period,
    tax_type        = p.tax_type
FROM product p
LEFT JOIN product_hearing_aid_detail phad ON phad.product_id = p.product_id
WHERE ed.product_id = p.product_id;

-- 2. pay_amount: 판매 완료 건에 대해 sale_amount를 아이템 수로 분배 (기존 데이터 한정)
--    진행 중 체험 건(sale_at IS NULL)은 기존 선수금 값 유지
--    ROUND 균등 반올림은 SUM(pay_amount) ≠ sale_amount가 될 수 있어,
--    몫+나머지 방식으로 앞쪽 행(experience_detail_id 순)에 1원씩 배정해 합계를 맞춘다.
WITH alloc AS (
    SELECT ed.experience_detail_id,
           (e.sale_amount / ic.cnt)
               + CASE
                     WHEN ROW_NUMBER() OVER (
                         PARTITION BY ed.experience_id
                         ORDER BY ed.experience_detail_id
                     ) <= (e.sale_amount % ic.cnt)
                         THEN 1
                     ELSE 0
                 END AS pay_share
    FROM experience_detail ed
             INNER JOIN experience e ON e.experience_id = ed.experience_id
             INNER JOIN (
        SELECT experience_id, COUNT(*) AS cnt
        FROM experience_detail
        GROUP BY experience_id
    ) ic ON ic.experience_id = ed.experience_id
    WHERE e.sale_at IS NOT NULL
      AND e.sale_amount IS NOT NULL
      AND ic.cnt > 0
)
UPDATE experience_detail ed
SET pay_amount = alloc.pay_share
FROM alloc
WHERE ed.experience_detail_id = alloc.experience_detail_id;

-- =============================================================================
-- Step 1-C: serial_number 컬럼 제거
-- ※ 코드 배포 완료 후 실행 (ed.serial_number 참조 코드가 모두 i.serial_number로 교체된 것 확인 후)
-- =============================================================================

-- [사전 확인] inventory.serial_number가 없는 레코드 존재 여부 확인 (0이어야 안전)
-- SELECT COUNT(*)
-- FROM experience_detail ed
-- LEFT JOIN inventory i ON i.inventory_id = ed.inventory_id
-- WHERE ed.serial_number IS NOT NULL AND i.serial_number IS NULL;

ALTER TABLE experience_detail DROP COLUMN IF EXISTS serial_number;
