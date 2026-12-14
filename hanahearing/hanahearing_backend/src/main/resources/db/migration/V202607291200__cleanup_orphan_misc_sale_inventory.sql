-- 기타판매(과세/배터리) 고아 재고 정리
-- 원인: 판매 등록 시 inventory INSERT 후 sale_detail.inventory_id 미연결 → 판매 취소 시 재고 미정리
-- 처리: inventory_status_sale = '5'(반품 완료) — 재고 목록 비가용
--
-- 대상:
--   A) 취소(CANCELED) 판매 품목에 inventory_id가 아직 연결된 기타재고
--   B) inventory_id NULL인 취소 기타판매 ↔ 미연결 고아 재고를
--      가맹·상품·일자 + ROW_NUMBER 로 1:1 매칭 (같은 날 여러 고아가 한 판매에 중복 붙지 않음)
-- 제외: 이미 반품 완료('5')

WITH
-- B용: 미연결 기타재고 (일자별 순번)
orphan_inv AS (
	SELECT i.inventory_id,
		i.franchise_id,
		i.product_id,
		i.inventory_status_sale,
		(
			SELECT MIN(ih.updated_at)::date
			FROM inventory_history ih
			WHERE ih.inventory_id = i.inventory_id
		) AS history_first_date,
		ROW_NUMBER() OVER (
			PARTITION BY i.franchise_id,
				i.product_id,
				(
					SELECT MIN(ih.updated_at)::date
					FROM inventory_history ih
					WHERE ih.inventory_id = i.inventory_id
				)
			ORDER BY i.inventory_id
		) AS rn
	FROM inventory i
	WHERE i.product_id IN (99999999, 99999998)
		AND i.inventory_status_sale IS DISTINCT FROM '5'
		AND NOT EXISTS (
			SELECT 1
			FROM sale_detail sd
			WHERE sd.inventory_id = i.inventory_id
		)
),
-- B용: inventory_id NULL인 취소 기타판매 품목 (일자별 순번)
canceled_misc AS (
	SELECT s.franchise_id,
		sd.product_id,
		s.sale_date::date AS sale_day,
		sd.sale_detail_id,
		ROW_NUMBER() OVER (
			PARTITION BY s.franchise_id, sd.product_id, s.sale_date::date
			ORDER BY s.sale_id, sd.sale_detail_id
		) AS rn
	FROM sale_detail sd
	INNER JOIN sale s ON s.sale_id = sd.sale_id
	WHERE s.sale_status = 'CANCELED'
		AND sd.product_id IN (99999999, 99999998)
		AND sd.inventory_id IS NULL
),
-- 업데이트 대상 inventory_id
target_inventory AS (
	-- A) 취소 판매에 inventory_id로 직접 연결
	SELECT DISTINCT i.inventory_id
	FROM inventory i
	INNER JOIN sale_detail sd ON sd.inventory_id = i.inventory_id
	INNER JOIN sale s ON s.sale_id = sd.sale_id
	WHERE i.product_id IN (99999999, 99999998)
		AND i.inventory_status_sale IS DISTINCT FROM '5'
		AND sd.product_id IN (99999999, 99999998)
		AND s.sale_status = 'CANCELED'

	UNION

	-- B) 1:1 매칭된 고아 재고
	SELECT o.inventory_id
	FROM orphan_inv o
	INNER JOIN canceled_misc c
		ON c.franchise_id = o.franchise_id
		AND c.product_id = o.product_id
		AND c.sale_day = o.history_first_date
		AND c.rn = o.rn
)
UPDATE inventory i
SET inventory_status_sale = '5'
WHERE i.inventory_id IN (SELECT inventory_id FROM target_inventory);

-- UPDATE 실행 전 영향 대상 확인용 (위 UPDATE와 동일 매칭 — 수동으로 먼저 실행해 볼 것)
/*
WITH
orphan_inv AS (
	SELECT i.inventory_id,
		i.franchise_id,
		i.product_id,
		i.inventory_status_sale,
		i.remarks,
		(
			SELECT MIN(ih.updated_at)
			FROM inventory_history ih
			WHERE ih.inventory_id = i.inventory_id
		) AS history_first_at,
		(
			SELECT MIN(ih.updated_at)::date
			FROM inventory_history ih
			WHERE ih.inventory_id = i.inventory_id
		) AS history_first_date,
		ROW_NUMBER() OVER (
			PARTITION BY i.franchise_id,
				i.product_id,
				(
					SELECT MIN(ih.updated_at)::date
					FROM inventory_history ih
					WHERE ih.inventory_id = i.inventory_id
				)
			ORDER BY i.inventory_id
		) AS rn,
		COUNT(*) OVER (
			PARTITION BY i.franchise_id,
				i.product_id,
				(
					SELECT MIN(ih.updated_at)::date
					FROM inventory_history ih
					WHERE ih.inventory_id = i.inventory_id
				)
		) AS same_day_orphan_cnt
	FROM inventory i
	WHERE i.product_id IN (99999999, 99999998)
		AND i.inventory_status_sale IS DISTINCT FROM '5'
		AND NOT EXISTS (
			SELECT 1
			FROM sale_detail sd
			WHERE sd.inventory_id = i.inventory_id
		)
),
canceled_misc AS (
	SELECT s.sale_id,
		s.sale_code,
		s.sale_date,
		s.sale_status,
		s.franchise_id,
		sd.sale_detail_id,
		sd.product_id,
		sd.pay_amount,
		s.sale_date::date AS sale_day,
		c.customer_id,
		c.name AS customer_name,
		c.alias AS customer_alias,
		cp.number AS customer_phone,
		ROW_NUMBER() OVER (
			PARTITION BY s.franchise_id, sd.product_id, s.sale_date::date
			ORDER BY s.sale_id, sd.sale_detail_id
		) AS rn,
		COUNT(*) OVER (
			PARTITION BY s.franchise_id, sd.product_id, s.sale_date::date
		) AS same_day_canceled_cnt
	FROM sale_detail sd
	INNER JOIN sale s ON s.sale_id = sd.sale_id
	LEFT JOIN customer c ON c.customer_id = s.customer_id
	LEFT JOIN customer_phone_number cp
		ON cp.customer_id = c.customer_id AND cp.default_flag = true
	WHERE s.sale_status = 'CANCELED'
		AND sd.product_id IN (99999999, 99999998)
		AND sd.inventory_id IS NULL
),
matched AS (
	-- A) inventory_id로 연결된 취소 판매
	SELECT 'A_LINKED' AS match_type,
		i.inventory_id,
		i.franchise_id,
		f.center_name AS franchise_name,
		i.product_id,
		p.product_name,
		i.inventory_status_sale,
		i.remarks,
		(
			SELECT MIN(ih.updated_at)
			FROM inventory_history ih
			WHERE ih.inventory_id = i.inventory_id
		) AS history_first_at,
		NULL::bigint AS same_day_orphan_cnt,
		NULL::bigint AS same_day_canceled_cnt,
		s.sale_id,
		s.sale_code,
		s.sale_date,
		s.sale_status,
		sd.sale_detail_id,
		sd.pay_amount,
		c.customer_id,
		c.name AS customer_name,
		c.alias AS customer_alias,
		cp.number AS customer_phone
	FROM inventory i
	INNER JOIN sale_detail sd ON sd.inventory_id = i.inventory_id
	INNER JOIN sale s ON s.sale_id = sd.sale_id
	LEFT JOIN franchise f ON f.franchise_id = i.franchise_id
	LEFT JOIN product p ON p.product_id = i.product_id
	LEFT JOIN customer c ON c.customer_id = s.customer_id
	LEFT JOIN customer_phone_number cp
		ON cp.customer_id = c.customer_id AND cp.default_flag = true
	WHERE i.product_id IN (99999999, 99999998)
		AND i.inventory_status_sale IS DISTINCT FROM '5'
		AND sd.product_id IN (99999999, 99999998)
		AND s.sale_status = 'CANCELED'

	UNION ALL

	-- B) 가맹·상품·일자 + rn 1:1 매칭
	SELECT 'B_ORPHAN' AS match_type,
		o.inventory_id,
		o.franchise_id,
		f.center_name AS franchise_name,
		o.product_id,
		p.product_name,
		o.inventory_status_sale,
		o.remarks,
		o.history_first_at,
		o.same_day_orphan_cnt,
		cm.same_day_canceled_cnt,
		cm.sale_id,
		cm.sale_code,
		cm.sale_date,
		cm.sale_status,
		cm.sale_detail_id,
		cm.pay_amount,
		cm.customer_id,
		cm.customer_name,
		cm.customer_alias,
		cm.customer_phone
	FROM orphan_inv o
	INNER JOIN canceled_misc cm
		ON cm.franchise_id = o.franchise_id
		AND cm.product_id = o.product_id
		AND cm.sale_day = o.history_first_date
		AND cm.rn = o.rn
	LEFT JOIN franchise f ON f.franchise_id = o.franchise_id
	LEFT JOIN product p ON p.product_id = o.product_id
)
SELECT *
FROM matched
ORDER BY franchise_id, sale_date DESC, sale_id, inventory_id;
*/
