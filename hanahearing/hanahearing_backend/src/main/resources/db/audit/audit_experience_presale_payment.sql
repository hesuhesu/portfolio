-- 체험 선결제 미수금·과납 점검 (READ ONLY)
-- 운영 DB READ ONLY 계정·리플리카에서만 실행. UPDATE/DELETE/INSERT 금지.
-- 선결제 기능 도입: V202606290001 (2026-06-29). 기간 제한 시 receipt_at 조건 추가.
--
-- 실행 순서: §12-0 → §12-A → §12-B → (이상 ID) §12-E, §12-F → §12-D

-- =============================================================================
-- §12-0. 선결제 체험 규모 요약
-- =============================================================================
WITH presale_experience AS (
    SELECT DISTINCT ed.experience_id
    FROM experience_detail ed
    LEFT JOIN orders_item oi ON oi.experience_detail_id = ed.experience_detail_id
    WHERE ed.inventory_id IS NULL
       OR oi.experience_detail_id IS NOT NULL
),
exp_metrics AS (
    SELECT
        e.experience_id,
        e.canceled_at IS NULL AND e.retrieve_at IS NULL AS is_active,
        e.sale_at IS NOT NULL AS is_sold,
        e.price AS deposit,
        COALESCE(e.sale_amount, (
            SELECT SUM(ed2.pay_amount) FROM experience_detail ed2 WHERE ed2.experience_id = e.experience_id
        )) AS sale_amount,
        COALESCE((
            SELECT SUM(sph.total_amount)
            FROM sales_purchase_history sph
            WHERE sph.ref_table_pk = e.experience_id
              AND sph.ref_table_name = 'experience'
              AND sph.type = 4
              AND sph.is_deleted = FALSE
        ), 0) AS total_paid
    FROM experience e
    WHERE e.experience_id IN (SELECT experience_id FROM presale_experience)
)
SELECT
    COUNT(*) AS presale_experience_total,
    COUNT(*) FILTER (WHERE is_active) AS active_count,
    COUNT(*) FILTER (WHERE is_active AND is_sold) AS active_sold_count,
    COUNT(*) FILTER (WHERE is_active AND NOT is_sold AND total_paid > 0) AS active_paid_not_sold,
    COUNT(*) FILTER (WHERE is_active AND NOT is_sold AND sale_amount > 0 AND total_paid >= sale_amount) AS stuck_paid_enough_not_sold,
    COUNT(*) FILTER (WHERE is_active AND sale_amount > 0 AND total_paid > sale_amount) AS overpaid_count,
    COALESCE(SUM(total_paid - sale_amount) FILTER (WHERE is_active AND sale_amount > 0 AND total_paid > sale_amount), 0) AS total_overpaid_won
FROM exp_metrics;

-- =============================================================================
-- §12-공통 CTE (§12-A, §12-B, §12-D 실행 시 아래 블록을 각 쿼리 앞에 붙여 사용)
-- =============================================================================
/*
WITH presale_experience AS (
    SELECT DISTINCT ed.experience_id
    FROM experience_detail ed
    LEFT JOIN orders_item oi ON oi.experience_detail_id = ed.experience_detail_id
    WHERE ed.inventory_id IS NULL
       OR oi.experience_detail_id IS NOT NULL
),
exp_pay AS (
    SELECT
        e.experience_id,
        e.customer_id,
        e.franchise_id,
        e.receipt_at,
        e.price AS deposit_amount,
        e.sale_amount,
        e.sale_at,
        e.paid_at,
        e.canceled_at,
        e.retrieve_at,
        c.name AS customer_name,
        COALESCE(e.sale_amount, item_sum.item_pay_total, 0) AS effective_sale_amount,
        COALESCE(pay_sum.total_paid, 0) AS total_paid,
        COALESCE(pay_sum.payment_count, 0) AS payment_count,
        pay_sum.first_payment_amount,
        pay_sum.second_plus_payment_sum
    FROM experience e
    JOIN presale_experience pe ON pe.experience_id = e.experience_id
    LEFT JOIN customer c ON c.customer_id = e.customer_id
    LEFT JOIN (
        SELECT experience_id, SUM(pay_amount) AS item_pay_total
        FROM experience_detail
        GROUP BY experience_id
    ) item_sum ON item_sum.experience_id = e.experience_id
    LEFT JOIN (
        SELECT
            ref_table_pk AS experience_id,
            SUM(total_amount) AS total_paid,
            COUNT(*) AS payment_count,
            MIN(total_amount) FILTER (WHERE rn = 1) AS first_payment_amount,
            SUM(total_amount) FILTER (WHERE rn > 1) AS second_plus_payment_sum
        FROM (
            SELECT
                sph.ref_table_pk,
                sph.total_amount,
                ROW_NUMBER() OVER (
                    PARTITION BY sph.ref_table_pk
                    ORDER BY COALESCE(sph.modified_occurred_at, sph.occurred_at), sph.sales_purchase_history_id
                ) AS rn
            FROM sales_purchase_history sph
            WHERE sph.ref_table_name = 'experience'
              AND sph.type = 4
              AND sph.is_deleted = FALSE
        ) ordered_pay
        GROUP BY ref_table_pk
    ) pay_sum ON pay_sum.experience_id = e.experience_id
    WHERE e.canceled_at IS NULL
      AND e.retrieve_at IS NULL
)
*/

-- =============================================================================
-- §12-A. 미완료·정상납부 (돈은 다 냈는데 sale_at NULL)
-- =============================================================================
WITH presale_experience AS (
    SELECT DISTINCT ed.experience_id
    FROM experience_detail ed
    LEFT JOIN orders_item oi ON oi.experience_detail_id = ed.experience_detail_id
    WHERE ed.inventory_id IS NULL
       OR oi.experience_detail_id IS NOT NULL
),
exp_pay AS (
    SELECT
        e.experience_id,
        e.customer_id,
        e.franchise_id,
        e.receipt_at,
        e.price AS deposit_amount,
        e.sale_amount,
        e.sale_at,
        e.paid_at,
        c.name AS customer_name,
        COALESCE(e.sale_amount, item_sum.item_pay_total, 0) AS effective_sale_amount,
        COALESCE(pay_sum.total_paid, 0) AS total_paid,
        COALESCE(pay_sum.payment_count, 0) AS payment_count,
        pay_sum.first_payment_amount,
        pay_sum.second_plus_payment_sum
    FROM experience e
    JOIN presale_experience pe ON pe.experience_id = e.experience_id
    LEFT JOIN customer c ON c.customer_id = e.customer_id
    LEFT JOIN (
        SELECT experience_id, SUM(pay_amount) AS item_pay_total
        FROM experience_detail
        GROUP BY experience_id
    ) item_sum ON item_sum.experience_id = e.experience_id
    LEFT JOIN (
        SELECT
            ref_table_pk AS experience_id,
            SUM(total_amount) AS total_paid,
            COUNT(*) AS payment_count,
            MIN(total_amount) FILTER (WHERE rn = 1) AS first_payment_amount,
            SUM(total_amount) FILTER (WHERE rn > 1) AS second_plus_payment_sum
        FROM (
            SELECT
                sph.ref_table_pk,
                sph.total_amount,
                ROW_NUMBER() OVER (
                    PARTITION BY sph.ref_table_pk
                    ORDER BY COALESCE(sph.modified_occurred_at, sph.occurred_at), sph.sales_purchase_history_id
                ) AS rn
            FROM sales_purchase_history sph
            WHERE sph.ref_table_name = 'experience'
              AND sph.type = 4
              AND sph.is_deleted = FALSE
        ) ordered_pay
        GROUP BY ref_table_pk
    ) pay_sum ON pay_sum.experience_id = e.experience_id
    WHERE e.canceled_at IS NULL
      AND e.retrieve_at IS NULL
)
SELECT
    p.experience_id,
    p.franchise_id,
    p.customer_id,
    p.customer_name,
    p.receipt_at::date AS receipt_date,
    p.deposit_amount,
    p.effective_sale_amount,
    p.total_paid,
    p.total_paid - p.effective_sale_amount AS surplus_won,
    p.payment_count,
    p.first_payment_amount,
    p.second_plus_payment_sum,
    p.paid_at::date AS deposit_paid_date,
    p.sale_amount AS sale_amount_db
FROM exp_pay p
WHERE p.sale_at IS NULL
  AND p.effective_sale_amount > 0
  AND p.total_paid >= p.effective_sale_amount
ORDER BY p.receipt_at DESC, p.experience_id;

-- =============================================================================
-- §12-B. 과납 의심
-- =============================================================================
WITH presale_experience AS (
    SELECT DISTINCT ed.experience_id
    FROM experience_detail ed
    LEFT JOIN orders_item oi ON oi.experience_detail_id = ed.experience_detail_id
    WHERE ed.inventory_id IS NULL
       OR oi.experience_detail_id IS NOT NULL
),
exp_pay AS (
    SELECT
        e.experience_id,
        e.customer_id,
        e.franchise_id,
        e.receipt_at,
        e.price AS deposit_amount,
        e.sale_amount,
        e.sale_at,
        c.name AS customer_name,
        COALESCE(e.sale_amount, item_sum.item_pay_total, 0) AS effective_sale_amount,
        COALESCE(pay_sum.total_paid, 0) AS total_paid,
        COALESCE(pay_sum.payment_count, 0) AS payment_count,
        pay_sum.first_payment_amount,
        pay_sum.second_plus_payment_sum
    FROM experience e
    JOIN presale_experience pe ON pe.experience_id = e.experience_id
    LEFT JOIN customer c ON c.customer_id = e.customer_id
    LEFT JOIN (
        SELECT experience_id, SUM(pay_amount) AS item_pay_total
        FROM experience_detail
        GROUP BY experience_id
    ) item_sum ON item_sum.experience_id = e.experience_id
    LEFT JOIN (
        SELECT
            ref_table_pk AS experience_id,
            SUM(total_amount) AS total_paid,
            COUNT(*) AS payment_count,
            MIN(total_amount) FILTER (WHERE rn = 1) AS first_payment_amount,
            SUM(total_amount) FILTER (WHERE rn > 1) AS second_plus_payment_sum
        FROM (
            SELECT
                sph.ref_table_pk,
                sph.total_amount,
                ROW_NUMBER() OVER (
                    PARTITION BY sph.ref_table_pk
                    ORDER BY COALESCE(sph.modified_occurred_at, sph.occurred_at), sph.sales_purchase_history_id
                ) AS rn
            FROM sales_purchase_history sph
            WHERE sph.ref_table_name = 'experience'
              AND sph.type = 4
              AND sph.is_deleted = FALSE
        ) ordered_pay
        GROUP BY ref_table_pk
    ) pay_sum ON pay_sum.experience_id = e.experience_id
    WHERE e.canceled_at IS NULL
      AND e.retrieve_at IS NULL
)
SELECT
    p.experience_id,
    p.franchise_id,
    p.customer_id,
    p.customer_name,
    p.receipt_at::date AS receipt_date,
    p.deposit_amount,
    p.effective_sale_amount,
    p.total_paid,
    p.total_paid - p.effective_sale_amount AS overpaid_amount,
    p.payment_count,
    p.first_payment_amount,
    p.second_plus_payment_sum,
    p.sale_at::date AS sale_date,
    CASE
        WHEN p.deposit_amount > 0
         AND ABS(p.total_paid - (p.effective_sale_amount + p.deposit_amount)) < 1
        THEN 'deposit_double_count_suspect'
        ELSE 'other_overpay'
    END AS overpay_pattern
FROM exp_pay p
WHERE p.effective_sale_amount > 0
  AND p.total_paid > p.effective_sale_amount
ORDER BY overpaid_amount DESC, p.experience_id;

-- =============================================================================
-- §12-C. 입고 후 inventory 연결 + 결제 2건+
-- =============================================================================
SELECT
    e.experience_id,
    e.franchise_id,
    c.name AS customer_name,
    e.receipt_at::date AS receipt_date,
    COUNT(*) FILTER (WHERE ed.inventory_id IS NULL) AS null_inv_rows,
    COUNT(*) FILTER (WHERE ed.inventory_id IS NOT NULL) AS linked_inv_rows,
    EXISTS (
        SELECT 1 FROM orders_item oi
        WHERE oi.experience_detail_id IN (
            SELECT ed2.experience_detail_id FROM experience_detail ed2 WHERE ed2.experience_id = e.experience_id
        )
    ) AS has_orders_item_link,
    (SELECT COUNT(*) FROM sales_purchase_history sph
     WHERE sph.ref_table_pk = e.experience_id
       AND sph.ref_table_name = 'experience'
       AND sph.type = 4 AND sph.is_deleted = FALSE) AS active_payments,
    e.sale_at,
    e.sale_amount
FROM experience e
JOIN experience_detail ed ON ed.experience_id = e.experience_id
LEFT JOIN customer c ON c.customer_id = e.customer_id
WHERE e.canceled_at IS NULL
  AND e.retrieve_at IS NULL
GROUP BY e.experience_id, e.franchise_id, c.name, e.receipt_at, e.sale_at, e.sale_amount
HAVING COUNT(*) FILTER (WHERE ed.inventory_id IS NULL) = 0
   AND (SELECT COUNT(*) FROM sales_purchase_history sph
        WHERE sph.ref_table_pk = e.experience_id
          AND sph.ref_table_name = 'experience'
          AND sph.type = 4 AND sph.is_deleted = FALSE) >= 2
   AND EXISTS (
       SELECT 1 FROM orders_item oi2
       JOIN experience_detail ed3 ON ed3.experience_detail_id = oi2.experience_detail_id
       WHERE ed3.experience_id = e.experience_id
   )
ORDER BY e.receipt_at DESC;

-- =============================================================================
-- §12-D. BE 버그 시그니처 (1차≈선수금, 2차+≈판매가 전액, 합>판매가)
-- =============================================================================
WITH presale_experience AS (
    SELECT DISTINCT ed.experience_id
    FROM experience_detail ed
    LEFT JOIN orders_item oi ON oi.experience_detail_id = ed.experience_detail_id
    WHERE ed.inventory_id IS NULL
       OR oi.experience_detail_id IS NOT NULL
),
exp_pay AS (
    SELECT
        e.experience_id,
        e.price AS deposit_amount,
        e.sale_at,
        c.name AS customer_name,
        COALESCE(e.sale_amount, item_sum.item_pay_total, 0) AS effective_sale_amount,
        COALESCE(pay_sum.total_paid, 0) AS total_paid,
        COALESCE(pay_sum.payment_count, 0) AS payment_count,
        pay_sum.first_payment_amount,
        pay_sum.second_plus_payment_sum
    FROM experience e
    JOIN presale_experience pe ON pe.experience_id = e.experience_id
    LEFT JOIN customer c ON c.customer_id = e.customer_id
    LEFT JOIN (
        SELECT experience_id, SUM(pay_amount) AS item_pay_total
        FROM experience_detail
        GROUP BY experience_id
    ) item_sum ON item_sum.experience_id = e.experience_id
    LEFT JOIN (
        SELECT
            ref_table_pk AS experience_id,
            SUM(total_amount) AS total_paid,
            COUNT(*) AS payment_count,
            MIN(total_amount) FILTER (WHERE rn = 1) AS first_payment_amount,
            SUM(total_amount) FILTER (WHERE rn > 1) AS second_plus_payment_sum
        FROM (
            SELECT
                sph.ref_table_pk,
                sph.total_amount,
                ROW_NUMBER() OVER (
                    PARTITION BY sph.ref_table_pk
                    ORDER BY COALESCE(sph.modified_occurred_at, sph.occurred_at), sph.sales_purchase_history_id
                ) AS rn
            FROM sales_purchase_history sph
            WHERE sph.ref_table_name = 'experience'
              AND sph.type = 4
              AND sph.is_deleted = FALSE
        ) ordered_pay
        GROUP BY ref_table_pk
    ) pay_sum ON pay_sum.experience_id = e.experience_id
    WHERE e.canceled_at IS NULL
      AND e.retrieve_at IS NULL
)
SELECT
    p.experience_id,
    p.customer_name,
    p.deposit_amount,
    p.effective_sale_amount,
    p.total_paid,
    p.first_payment_amount,
    p.second_plus_payment_sum,
    p.sale_at,
    p.payment_count
FROM exp_pay p
WHERE p.deposit_amount > 0
  AND p.payment_count >= 2
  AND p.effective_sale_amount > 0
  AND ABS(p.first_payment_amount - p.deposit_amount) < 1
  AND ABS(p.second_plus_payment_sum - p.effective_sale_amount) < 1
  AND p.total_paid > p.effective_sale_amount
ORDER BY p.experience_id;

-- =============================================================================
-- §12-E. 건별 결제 이력 드릴다운 (experience_id IN (...) 수정 후 실행)
-- =============================================================================
/*
SELECT
    sph.sales_purchase_history_id,
    sph.ref_table_pk AS experience_id,
    sph.total_amount,
    sph.no_tax_amount,
    sph.tax_amount,
    sph.payment_type,
    sph.content,
    COALESCE(sph.modified_occurred_at, sph.occurred_at) AS paid_at,
    sph.is_deleted,
    sph.cancelled_at
FROM sales_purchase_history sph
WHERE sph.ref_table_name = 'experience'
  AND sph.type = 4
  AND sph.ref_table_pk IN (12345, 12346)
ORDER BY sph.ref_table_pk, COALESCE(sph.modified_occurred_at, sph.occurred_at), sph.sales_purchase_history_id;
*/

-- =============================================================================
-- §12-F. 체험·품목·주문 연결 상태 (experience_id IN (...) 수정 후 실행)
-- =============================================================================
/*
SELECT
    e.experience_id,
    e.franchise_id,
    c.name AS customer_name,
    e.price AS deposit,
    e.sale_amount,
    e.paid_at,
    e.sale_at,
    ed.experience_detail_id,
    ed.inventory_id,
    ed.product_id,
    ed.pay_amount AS item_sale_price,
    oi.orders_item_id,
    oi.orders_id
FROM experience e
JOIN experience_detail ed ON ed.experience_id = e.experience_id
LEFT JOIN customer c ON c.customer_id = e.customer_id
LEFT JOIN orders_item oi ON oi.experience_detail_id = ed.experience_detail_id
WHERE e.experience_id IN (12345)
ORDER BY e.experience_id, ed.experience_detail_id;
*/
