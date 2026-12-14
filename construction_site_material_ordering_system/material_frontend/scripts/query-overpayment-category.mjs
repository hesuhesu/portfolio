import mysql from 'mysql2/promise';

const siteId = 78;
const conn = await mysql.createConnection({
  host: '192.168.0.6',
  port: 3306,
  user: 'devuser',
  password: 'g9dev1!',
  database: 'material',
});

const sql = `
WITH sumPurchaseAndMaterial AS (
  SELECT mr.used_quantity AS usedQuantity, m.material_id AS materialId, mr.category1 AS category1
  FROM material_request mr JOIN material m ON mr.material_id = m.material_id
  WHERE mr.status = '2' AND m.site_id = ?
  UNION ALL
  SELECT pr.quantity AS usedQuantity, m.material_id AS materialId, pr.category1 AS category1
  FROM purchase_request pr JOIN material m ON pr.material_id = m.material_id
  WHERE pr.status = '3' AND m.site_id = ?
),
agg AS (
  SELECT sp.materialId, sp.category1, SUM(sp.usedQuantity) AS sum_used
  FROM sumPurchaseAndMaterial sp GROUP BY sp.materialId, sp.category1
)
SELECT agg.category1,
  SUM(CASE WHEN COALESCE(m.initial_qty, 0) < agg.sum_used THEN agg.sum_used ELSE 0 END) AS totalPaymentCount,
  SUM(CASE WHEN COALESCE(m.initial_qty, 0) < agg.sum_used THEN m.initial_qty ELSE 0 END) AS totalInitialQty
FROM agg JOIN material m ON agg.materialId = m.material_id
GROUP BY agg.category1
HAVING COALESCE(totalPaymentCount, 0) > COALESCE(totalInitialQty, 0)
ORDER BY totalPaymentCount DESC
LIMIT 11`;

const [rows] = await conn.query(sql, [siteId, siteId]);
console.log(JSON.stringify(rows, null, 2));
await conn.end();
