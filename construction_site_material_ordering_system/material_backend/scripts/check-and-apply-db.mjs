/**
 * 로컬 material DB — norm/권한 컬럼 존재 확인 후 없으면 DDL 적용
 */
import mysql from 'mysql2/promise';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '..');

const config = {
  host: '192.168.0.6',
  port: 3306,
  user: 'devuser',
  password: 'g9dev1!',
  database: 'material',
  multipleStatements: true,
};

async function columnExists(conn, table, column) {
  const [rows] = await conn.query(
    `SELECT COUNT(*) AS cnt FROM information_schema.COLUMNS
     WHERE TABLE_SCHEMA = ? AND TABLE_NAME = ? AND COLUMN_NAME = ?`,
    [config.database, table, column]
  );
  return rows[0].cnt > 0;
}

async function runSqlFile(conn, relativePath) {
  const full = path.join(root, relativePath);
  const sql = fs.readFileSync(full, 'utf8');
  console.log(`\n>> 실행: ${relativePath}`);
  await conn.query(sql);
  console.log(`   OK`);
}

async function main() {
  const conn = await mysql.createConnection(config);
  console.log(`DB 연결: ${config.host}/${config.database}`);

  const checks = {
    'material.category1_norm': await columnExists(conn, 'material', 'category1_norm'),
    'material.category_hash': await columnExists(conn, 'material', 'category_hash'),
    'account_site.can_view_price': await columnExists(conn, 'account_site', 'can_view_price'),
    'material_request.category1_raw': await columnExists(conn, 'material_request', 'category1_raw'),
  };
  console.log('\n컬럼 상태:', checks);

  if (!checks['material.category1_norm']) {
    await runSqlFile(conn, 'sql/V20260831_material_category_norm.sql');
  } else {
    console.log('\n>> material norm 컬럼 이미 존재 — Step A 스킵');
  }

  if (!checks['account_site.can_view_price']) {
    const hasLegacy =
      (await columnExists(conn, 'account_site', 'can_view_unit_price')) ||
      (await columnExists(conn, 'account_site', 'can_view_amount'));
    if (hasLegacy) {
      await runSqlFile(conn, 'sql/V20260902_merge_price_permission.sql');
    } else {
      await runSqlFile(conn, 'sql/V20260901_site_exposure_permissions.sql');
    }
  } else {
    console.log('\n>> 권한 컬럼 이미 존재 — 스킵');
  }

  if (!checks['material_request.category1_raw']) {
    await runSqlFile(conn, 'sql/V20260903_request_category_snapshot.sql');
  } else {
    console.log('\n>> 스냅샷 컬럼 이미 존재 — 스킵');
  }

  const [normNull] = await conn.query(
    'SELECT COUNT(*) AS cnt FROM material WHERE category_hash IS NULL'
  );
  console.log(`\nbackfill 대상(material.category_hash IS NULL): ${normNull[0].cnt}건`);
  console.log('backfill: POST http://localhost:8088/material/api/material/admin/backfill-category-norm');

  await conn.end();
}

main().catch((e) => {
  console.error('실패:', e.message);
  process.exit(1);
});
