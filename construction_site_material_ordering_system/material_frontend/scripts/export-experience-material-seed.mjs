/**
 * material DB 1465~1798 → 체험 자재 DATA 시드 JSON 생성
 * 실행: node scripts/export-experience-material-seed.mjs
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import mysql from 'mysql2/promise';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outPath = path.join(
  __dirname,
  '../src/page/desktop/experience-material-register/_local/experienceMaterialSeedData.json',
);

const conn = await mysql.createConnection({
  host: '192.168.0.6',
  port: 3306,
  user: 'devuser',
  password: 'g9dev1!',
  database: 'material',
});

const [rows] = await conn.query(
  `SELECT m.material_id AS materialId,
          mt.type_name AS typeName,
          s.supply_name AS supplyName,
          m.category1,
          m.category2,
          m.category3,
          m.product_name AS productName,
          m.spec,
          m.spec_detail1 AS specDetail1,
          m.spec_detail2 AS specDetail2,
          m.spec_detail3 AS specDetail3,
          m.size,
          m.unit,
          m.initial_qty AS initialQty,
          m.material_type_id AS materialTypeId,
          m.unit_price AS unitPriceRaw,
          m.vendors
   FROM material m
   JOIN supply_type s ON m.supply_type_id = s.supply_id
   JOIN material_type mt ON m.material_type_id = mt.type_id
   WHERE m.material_id BETWEEN 1465 AND 1798
   ORDER BY m.material_id ASC`,
);

await conn.end();

const mapped = rows.map((r) => {
  const isNew = Number(r.materialTypeId) === 3;
  const unitPrice = isNew ? 0 : Number(r.unitPriceRaw) || 0;
  const initialQty = Number(r.initialQty) || 0;
  return {
    materialId: Number(r.materialId),
    typeName: r.typeName ?? '',
    supplyName: r.supplyName ?? '',
    category1: r.category1 ?? '',
    category2: r.category2 ?? '',
    category3: r.category3 ?? '',
    productName: r.productName ?? '',
    spec: r.spec ?? '',
    specDetail1: r.specDetail1 ?? '',
    specDetail2: r.specDetail2 ?? '',
    specDetail3: r.specDetail3 ?? '',
    size: r.size ?? '',
    unit: r.unit ?? '',
    initialQty,
    totalQty: initialQty,
    unitPrice,
    vendors: r.vendors ?? '',
  };
});

fs.writeFileSync(outPath, JSON.stringify(mapped, null, 0));
console.log(`Wrote ${mapped.length} rows to ${outPath}`);
