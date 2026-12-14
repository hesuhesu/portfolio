-- ============================================================================
-- Migration: Fix Returns Refund Quantity Calculation
-- Date: 2025-12-14
-- Description:
--   제조사 취소 자동 반품 시 환불액 계산 오류 수정
--   기존: 단가만 합산 (수량 미반영)
--   수정: 단가 × 수량으로 정확히 계산
--
--   이 스크립트는 기존에 잘못 계산된 환불 데이터를 조회하고 수정합니다.
-- ============================================================================

-- ============================================================================
-- STEP 1: 조회 - 영향받은 반품 건 확인
-- ============================================================================
-- 이 쿼리를 먼저 실행하여 수정이 필요한 데이터를 확인하세요

SELECT r.returns_id,
       r.returns_code,
       r.franchise_id,
       r.returns_type,
       r.returns_at,
       r.returns_done_postpaid_at,

       -- 현재 환불된 금액 (deposit_transaction에서 조회)
       COALESCE(SUM(NULLIF(dt.amount, '')::bigint), 0)                                                       AS actual_refunded_amount,

       -- 정확한 환불 금액 (단가 × 수량)
       COALESCE(SUM(oi.purchase_unit_price * oi.quantity), 0)                                    AS correct_refund_amount,

       -- 차액 (추가 환불해야 할 금액)
       COALESCE(SUM(oi.purchase_unit_price * oi.quantity), 0) - COALESCE(SUM(NULLIF(dt.amount, '')::bigint), 0) AS refund_difference,

       -- 품목 수
       COUNT(ri.returns_item_id)                                                                         AS item_count,

       -- 총 수량
       SUM(oi.quantity)                                                                                  AS total_quantity

FROM returns r
         -- 반품 품목
         LEFT JOIN returns_item ri ON ri.returns_id = r.returns_id

    -- 재고 정보
         LEFT JOIN inventory i ON i.inventory_id = ri.inventory_id

    -- 주문 품목 (단가, 수량)
         LEFT JOIN orders_item oi ON oi.orders_item_id = i.orders_item_id

    -- 예치금 거래 내역 (환불 금액 확인)
         LEFT JOIN deposit_transaction dt ON dt.ref_table_name = 'returns'
    AND dt.ref_table_pk = r.returns_id::VARCHAR
    AND dt.type = 'REFUND'

WHERE
  -- 반품 처리 완료된 건만 (returns_done_postpaid_at이 설정됨)
    r.returns_done_postpaid_at IS NOT NULL

  -- 제조사 취소 반품 (M 타입) 우선 확인
  -- 필요시 다른 타입도 포함: AND r.returns_type IN ('M', 'N', 'F')
  AND r.returns_type = 'M'

GROUP BY r.returns_id,
         r.returns_code,
         r.franchise_id,
         r.returns_type,
         r.returns_at,
         r.returns_done_postpaid_at

-- 차액이 있는 건만 표시 (= 수정이 필요한 건)
HAVING COALESCE(SUM(oi.purchase_unit_price * oi.quantity), 0) - COALESCE(SUM(NULLIF(dt.amount, '')::bigint), 0) > 0

ORDER BY r.returns_id DESC;


-- ============================================================================
-- STEP 2: 차액 환불 트랜잭션 생성 (데이터 수정)
-- ============================================================================
-- 주의: 실제 환경에서 실행하기 전에 백업을 먼저 수행하세요!
-- 주의: STEP 1의 조회 결과를 먼저 검토한 후 실행하세요!


-- 트랜잭션 시작
BEGIN;

-- 2-1. 차액 환불 트랜잭션 삽입
INSERT INTO deposit_transaction (franchise_id,
                                 type,
                                 amount,
                                 balance,
                                 user_id,
                                 occurred_at,
                                 ref_table_name,
                                 ref_table_pk,
                                 remarks)
SELECT r.franchise_id,
       'REFUND'                                                                                               AS type,

       -- 차액 (추가 환불할 금액)
       (COALESCE(SUM(oi.purchase_unit_price * oi.quantity), 0) - COALESCE(SUM(NULLIF(dt.amount, '')::bigint), 0))::varchar   AS amount,

       -- 현재 예치금 잔액 + 차액
       ((SELECT NULLIF(balance, '')::bigint
        FROM deposit_balance
        WHERE franchise_id = r.franchise_id) + (COALESCE(SUM(oi.purchase_unit_price * oi.quantity), 0) -
                                                COALESCE(SUM(NULLIF(dt.amount, '')::bigint), 0)))::varchar                          AS balance,

       -- 처리자 (시스템 관리자로 설정, 필요시 수정)
       1                                                                                                      AS user_id, -- TODO: 시스템 관리자 user_id로 변경

       NOW()                                                                                                  AS occurred_at,

       'returns'                                                                                              AS ref_table_name,
       r.returns_id::VARCHAR                                                                                  AS ref_table_pk,

       '환불액 재계산 보정 (수량 미반영 오류 수정)'                                                                            AS remarks

FROM returns r
         LEFT JOIN returns_item ri ON ri.returns_id = r.returns_id
         LEFT JOIN inventory i ON i.inventory_id = ri.inventory_id
         LEFT JOIN orders_item oi ON oi.orders_item_id = i.orders_item_id
         LEFT JOIN deposit_transaction dt ON dt.ref_table_name = 'returns'
    AND dt.ref_table_pk = r.returns_id::VARCHAR
    AND dt.type = 'REFUND'

WHERE r.returns_done_postpaid_at IS NOT NULL
  AND r.returns_type = 'M' -- 제조사 취소 반품만

GROUP BY r.returns_id,
         r.franchise_id,
         r.returns_code

HAVING COALESCE(SUM(oi.purchase_unit_price * oi.quantity), 0) - COALESCE(SUM(NULLIF(dt.amount, '')::bigint), 0) > 0;


-- 2-2. 예치금 잔액 업데이트
UPDATE deposit_balance db
SET balance    = (NULLIF(db.balance, '')::bigint + COALESCE((SELECT SUM(correction_amount)
                                        FROM (SELECT COALESCE(SUM(oi.purchase_unit_price * oi.quantity), 0) -
                                                     COALESCE(SUM(NULLIF(dt.amount, '')::bigint), 0) AS correction_amount
                                              FROM returns r
                                                       LEFT JOIN returns_item ri ON ri.returns_id = r.returns_id
                                                       LEFT JOIN inventory i ON i.inventory_id = ri.inventory_id
                                                       LEFT JOIN orders_item oi ON oi.orders_item_id = i.orders_item_id
                                                       LEFT JOIN deposit_transaction dt ON dt.ref_table_name = 'returns'
                                                  AND dt.ref_table_pk = r.returns_id::VARCHAR
                                                  AND dt.type = 'REFUND'
                                              WHERE r.franchise_id = db.franchise_id
                                                AND r.returns_done_postpaid_at IS NOT NULL
                                                AND r.returns_type = 'M'
                                              GROUP BY r.returns_id
                                              HAVING COALESCE(SUM(oi.purchase_unit_price * oi.quantity), 0) -
                                                     COALESCE(SUM(NULLIF(dt.amount, '')::bigint), 0) > 0) AS corrections),
                                       0))::varchar,
    updated_at = NOW()
WHERE db.franchise_id IN (SELECT DISTINCT r.franchise_id
                          FROM returns r
                                   LEFT JOIN returns_item ri ON ri.returns_id = r.returns_id
                                   LEFT JOIN inventory i ON i.inventory_id = ri.inventory_id
                                   LEFT JOIN orders_item oi ON oi.orders_item_id = i.orders_item_id
                                   LEFT JOIN deposit_transaction dt ON dt.ref_table_name = 'returns'
                              AND dt.ref_table_pk = r.returns_id::VARCHAR
                              AND dt.type = 'REFUND'
                          WHERE r.returns_done_postpaid_at IS NOT NULL
                            AND r.returns_type = 'M'
                          GROUP BY r.returns_id
                          HAVING COALESCE(SUM(oi.purchase_unit_price * oi.quantity), 0) -
                                 COALESCE(SUM(NULLIF(dt.amount, '')::bigint), 0) > 0);

-- 확인: 수정된 데이터 확인
SELECT 'Correction Complete'  AS status,
       COUNT(*)               AS affected_returns_count,
       SUM(refund_difference) AS total_refund_difference
FROM (SELECT r.returns_id,
             COALESCE(SUM(oi.purchase_unit_price * oi.quantity), 0) -
             COALESCE(SUM(NULLIF(dt.amount, '')::bigint), 0) AS refund_difference
      FROM returns r
               LEFT JOIN returns_item ri ON ri.returns_id = r.returns_id
               LEFT JOIN inventory i ON i.inventory_id = ri.inventory_id
               LEFT JOIN orders_item oi ON oi.orders_item_id = i.orders_item_id
               LEFT JOIN deposit_transaction dt ON dt.ref_table_name = 'returns'
          AND dt.ref_table_pk = r.returns_id::VARCHAR
          AND dt.type = 'REFUND'
      WHERE r.returns_done_postpaid_at IS NOT NULL
        AND r.returns_type = 'M'
      GROUP BY r.returns_id
      HAVING COALESCE(SUM(oi.purchase_unit_price * oi.quantity), 0) - COALESCE(SUM(NULLIF(dt.amount, '')::bigint), 0) >
             0) AS corrections;

-- 트랜잭션 커밋 (문제없으면 실행)
COMMIT;

-- 문제 발생 시 롤백
-- ROLLBACK;



-- ============================================================================
-- 실행 가이드
-- ============================================================================
-- 1. STEP 1 쿼리를 먼저 실행하여 영향받은 데이터를 확인합니다
-- 2. 결과를 검토하고 차액(refund_difference)이 올바른지 확인합니다
-- 3. 데이터베이스 백업을 수행합니다
-- 4. STEP 2의 주석을 해제하고 실행합니다 (/* */ 제거)
-- 5. 확인 쿼리로 수정 결과를 검증합니다
-- 6. 문제가 없으면 COMMIT, 문제가 있으면 ROLLBACK을 실행합니다
-- ============================================================================
