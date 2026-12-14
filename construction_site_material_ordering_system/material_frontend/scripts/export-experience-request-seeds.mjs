/**
 * 체험 모드 시드 생성기 (DB → 정적 JSON)
 *
 * 생성 파일:
 * - src/page/desktop/experience-material-request/_local/experienceMaterialRequestSeed.json
 * - src/page/desktop/experience-purchase-request/_local/experiencePurchaseRequestSeed.json
 *
 * 실행:
 *   node scripts/export-experience-request-seeds.mjs
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import mysql from 'mysql2/promise';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '..');

const outMaterial = path.join(
  root,
  'src/page/desktop/experience-material-request/_local/experienceMaterialRequestSeed.json',
);
const outPurchase = path.join(
  root,
  'src/page/desktop/experience-purchase-request/_local/experiencePurchaseRequestSeed.json',
);

const conn = await mysql.createConnection({
  host: '192.168.0.6',
  port: 3306,
  user: 'devuser',
  password: 'g9dev1!',
  database: 'material',
});

const [mrRows] = await conn.query(
  'SELECT request_id, material_id, request_date, last_history_date, status, request_team, requester, quantity, used_quantity, shortage_quantity, unit, unit_price, amount, vendors, description, spec, spec_detail1, spec_detail2, spec_detail3, size, category1, category2, category3, product, product_name, created_at, updated_at FROM material_request WHERE request_id BETWEEN 340 AND 347 ORDER BY request_id',
);
const [mrHistRows] = await conn.query(
  'SELECT history_id, request_id, created_at, change_date, changer, status, comment FROM material_request_history WHERE history_id BETWEEN 740 AND 752 ORDER BY history_id',
);

const [prRows] = await conn.query(
  'SELECT purchase_id, material_id, material_request_id, request_date, due_date, last_history_date, status, quantity, amount, request_team, requester, user_name, destination, vendors, description, requester_uid, material_type_id, supply_type_id, category1, category2, category3, product, product_name, spec, spec_detail1, spec_detail2, spec_detail3, size, initial_qty, unit_price, unit, created_at, updated_at FROM purchase_request WHERE purchase_id BETWEEN 215 AND 223 ORDER BY purchase_id',
);
const [prHistRows] = await conn.query(
  'SELECT history_id, purchase_request_id, created_at, change_date, changer, status, comment FROM purchase_request_history WHERE history_id BETWEEN 464 AND 476 ORDER BY history_id',
);

await conn.end();

const iso = (d) => (d ? new Date(d).toISOString() : null);
const ymd = (d) => (d ? new Date(d).toISOString().slice(0, 10) : null);

const materialSeed = {
  requests: mrRows.map((r) => ({
    materialRequestId: Number(r.request_id),
    materialId: Number(r.material_id),
    requestDate: ymd(r.request_date) ?? '',
    lastHistoryDate: ymd(r.last_history_date) ?? ymd(r.request_date) ?? '',
    product: r.product ?? '',
    price: String(r.amount ?? '0'),
    requestTeam: r.request_team ?? '',
    requester: r.requester ?? '',
    status: Number(r.status) === 1 ? '요청' : Number(r.status) === 2 ? '지급완료' : Number(r.status) === 3 ? '부분지급' : Number(r.status) === 4 ? '취소' : Number(r.status) === 5 ? '반려' : '',
    usedQuantity: Number(r.used_quantity ?? 0),
    category1: r.category1 ?? '',
    category2: r.category2 ?? '',
    category3: r.category3 ?? '',
    initialQty: Number(r.quantity ?? 0),
    totalQty: Number(r.quantity ?? 0),
    updatedAt: iso(r.updated_at) ?? new Date().toISOString(),
    createdAt: iso(r.created_at) ?? new Date().toISOString(),
    materialTypeId: 1,
    supplyTypeId: 1,
    productName: r.product_name ?? '',
    spec: r.spec ?? '',
    specDetail1: r.spec_detail1 ?? '',
    specDetail2: r.spec_detail2 ?? '',
    specDetail3: r.spec_detail3 ?? '',
    size: r.size ?? '',
    unit: r.unit ?? '',
    quantity: Number(r.quantity ?? 0),
    unitPrice: String(r.unit_price ?? '0'),
    vendors: r.vendors ?? '',
    description: r.description ?? '',
    manager: '',
    siteId: 880001,
  })),
  historyByRequestId: Object.fromEntries(
    mrRows.map((r) => [
      String(r.request_id),
      mrHistRows
        .filter((h) => Number(h.request_id) === Number(r.request_id))
        .map((h) => ({
          createdAt: iso(h.created_at) ?? new Date().toISOString(),
          changer: h.changer ?? '',
          status:
            Number(h.status) === 1
              ? '요청'
              : Number(h.status) === 2
                ? '지급완료'
                : Number(h.status) === 3
                  ? '부분지급'
                  : Number(h.status) === 4
                    ? '취소'
                    : Number(h.status) === 5
                      ? '반려'
                      : '',
          comment: h.comment ?? '',
        })),
    ]),
  ),
};

const purchaseSeed = {
  requests: prRows.map((r) => ({
    purchaseId: Number(r.purchase_id),
    requestDate: ymd(r.request_date) ?? '',
    dueDate: ymd(r.due_date) ?? (ymd(r.request_date) ?? ''),
    product: r.product ?? '',
    amount: String(r.amount ?? '0'),
    requestTeam: r.request_team ?? '',
    requester: r.requester ?? '',
    status: Number(r.status) === 1 ? '요청' : Number(r.status) === 2 ? '발주완료' : Number(r.status) === 3 ? '지급완료' : Number(r.status) === 4 ? '취소' : Number(r.status) === 5 ? '반려' : '',
    category1: r.category1 ?? '',
    category2: r.category2 ?? '',
    category3: r.category3 ?? '',
    initialQty: Number(r.initial_qty ?? 0),
    totalQty: Number(r.initial_qty ?? 0),
    updatedAt: iso(r.updated_at) ?? new Date().toISOString(),
    createdAt: iso(r.created_at) ?? new Date().toISOString(),
    materialTypeId: Number(r.material_type_id ?? 1),
    supplyTypeId: Number(r.supply_type_id ?? 1),
    productName: r.product_name ?? '',
    spec: r.spec ?? '',
    specDetail1: r.spec_detail1 ?? '',
    specDetail2: r.spec_detail2 ?? '',
    specDetail3: r.spec_detail3 ?? '',
    size: r.size ?? '',
    unit: r.unit ?? '',
    quantity: Number(r.quantity ?? 0),
    unitPrice: String(r.unit_price ?? '0'),
    vendors: r.vendors ?? '',
    description: r.description ?? '',
    destination: r.destination ?? '',
    manager: '',
    siteId: 880001,
    materialId: Number(r.material_id),
  })),
  historyByPurchaseId: Object.fromEntries(
    prRows.map((r) => [
      String(r.purchase_id),
      prHistRows
        .filter((h) => Number(h.purchase_request_id) === Number(r.purchase_id))
        .map((h) => ({
          createdAt: iso(h.created_at) ?? new Date().toISOString(),
          changer: h.changer ?? '',
          status:
            Number(h.status) === 1
              ? '요청'
              : Number(h.status) === 2
                ? '발주완료'
                : Number(h.status) === 3
                  ? '지급완료'
                  : Number(h.status) === 4
                    ? '취소'
                    : Number(h.status) === 5
                      ? '반려'
                      : '',
          comment: h.comment ?? '',
        })),
    ]),
  ),
};

fs.writeFileSync(outMaterial, JSON.stringify(materialSeed, null, 0));
fs.writeFileSync(outPurchase, JSON.stringify(purchaseSeed, null, 0));
console.log(`Wrote material seed: ${outMaterial}`);
console.log(`Wrote purchase seed: ${outPurchase}`);

