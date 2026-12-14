import mysql from 'mysql2/promise';

const config = {
  host: '192.168.0.6', port: 3306, user: 'devuser', password: 'g9dev1!', database: 'material',
};

const conn = await mysql.createConnection(config);

async function hasColumn(table, col) {
  const [r] = await conn.query(
    `SELECT COUNT(*) c FROM information_schema.COLUMNS WHERE TABLE_SCHEMA=? AND TABLE_NAME=? AND COLUMN_NAME=?`,
    [config.database, table, col]
  );
  return r[0].c > 0;
}

async function hasIndex(table, name) {
  const [r] = await conn.query(
    `SELECT COUNT(*) c FROM information_schema.STATISTICS WHERE TABLE_SCHEMA=? AND TABLE_NAME=? AND INDEX_NAME=?`,
    [config.database, table, name]
  );
  return r[0].c > 0;
}

const [nullHash] = await conn.query('SELECT COUNT(*) c FROM material WHERE category_hash IS NULL');
const [legacy] = await conn.query(
  `SELECT COUNT(*) c FROM information_schema.COLUMNS WHERE TABLE_SCHEMA=? AND TABLE_NAME='account_site' AND COLUMN_NAME IN ('can_view_unit_price','can_view_amount')`,
  [config.database]
);

console.log(JSON.stringify({
  '001 norm columns': await hasColumn('material', 'category1_norm'),
  '002 uk_material_site_category_hash': await hasIndex('material', 'uk_material_site_category_hash'),
  '003 can_view_price (site)': await hasColumn('account_site', 'can_view_price'),
  '004 can_download_excel dropped (site)': !(await hasColumn('account_site', 'can_download_excel')),
  '004 legacy cols remain': legacy[0].c > 0,
  '005 snapshot (material_request)': await hasColumn('material_request', 'category1_raw'),
  '005 snapshot (purchase_request)': await hasColumn('purchase_request', 'form_category1'),
  backfillPending: nullHash[0].c,
}, null, 2));

await conn.end();
