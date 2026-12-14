/**
 * 운영 DB(133.186.132.127) 스키마를 로컬 material DB 구조에 맞춤
 * usage: node scripts/apply-prod-schema-migration.mjs
 */
import mysql from 'mysql2/promise';
import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '..');
const sqlDir = path.join(root, '추가개발 sql');

const remote = {
  host: process.env.PROD_DB_HOST || '133.186.132.127',
  port: Number(process.env.PROD_DB_PORT || 3306),
  user: process.env.PROD_DB_USER || 'leedaeri',
  password: process.env.PROD_DB_PASSWORD || 'rhksflrhtn123!@#',
  database: process.env.PROD_DB_NAME || 'material',
  multipleStatements: true,
};

async function hasColumn(conn, table, col) {
  const [r] = await conn.query(
    `SELECT COUNT(*) AS c FROM information_schema.COLUMNS
     WHERE TABLE_SCHEMA = ? AND TABLE_NAME = ? AND COLUMN_NAME = ?`,
    [remote.database, table, col],
  );
  return r[0].c > 0;
}

async function hasIndex(conn, table, name) {
  const [r] = await conn.query(
    `SELECT COUNT(*) AS c FROM information_schema.STATISTICS
     WHERE TABLE_SCHEMA = ? AND TABLE_NAME = ? AND INDEX_NAME = ?`,
    [remote.database, table, name],
  );
  return r[0].c > 0;
}

async function runSqlFile(conn, fileName) {
  const full = path.join(sqlDir, fileName);
  const sql = fs.readFileSync(full, 'utf8');
  console.log(`>> SQL: ${fileName}`);
  await conn.query(sql);
  console.log('   OK');
}

function trimToEmpty(v) {
  return v == null ? '' : String(v).trim();
}

function splitTopLevelByCommaRespectBraces(s) {
  const out = [];
  let cur = '';
  let braceDepth = 0;
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if (ch === '{') braceDepth++;
    if (ch === '}') braceDepth = Math.max(0, braceDepth - 1);
    if (ch === ',' && braceDepth === 0) {
      out.push(cur.trim());
      cur = '';
      continue;
    }
    cur += ch;
  }
  const last = cur.trim();
  if (last) out.push(last);
  return out;
}

function normalizeToken(token) {
  if (!token) return '';
  const t = token.trim();
  if (!t) return '';
  let result = '';
  let i = 0;
  while (i < t.length) {
    if (t[i] === '{') {
      let depth = 0;
      let end = -1;
      for (let j = i; j < t.length; j++) {
        if (t[j] === '{') depth++;
        else if (t[j] === '}') {
          depth--;
          if (depth === 0) {
            end = j;
            break;
          }
        }
      }
      if (end === -1) {
        result += t.slice(i);
        break;
      }
      const inner = t.slice(i + 1, end).trim();
      if (inner) {
        const commaIdx = inner.indexOf(',');
        const first = commaIdx >= 0 ? inner.slice(0, commaIdx).trim() : inner;
        result += first;
      }
      i = end + 1;
    } else {
      result += t[i];
      i++;
    }
  }
  return result.trim();
}

function parseCategory(raw) {
  const s = trimToEmpty(raw);
  if (!s) return '';
  const tokens = splitTopLevelByCommaRespectBraces(s);
  const normalized = [];
  for (const tok of tokens) {
    const v = normalizeToken(tok);
    if (v) normalized.push(v);
  }
  return normalized.join(',');
}

function buildProductNorm(norm1, norm2, norm3) {
  return [norm1, norm2, norm3].filter((s) => s && s.trim()).join('|');
}

function buildCategoryPipe(c1, c2, c3) {
  return [parseCategory(c1), parseCategory(c2), parseCategory(c3)]
    .filter((s) => s && s.trim())
    .join(' | ');
}

function computeCategoryHash(siteId, c1, c2, c3) {
  const sid = siteId != null ? Number(siteId) : 0;
  const payload =
    String(sid) +
    '\0' +
    trimToEmpty(c1) +
    '\0' +
    trimToEmpty(c2) +
    '\0' +
    trimToEmpty(c3);
  return crypto.createHash('sha256').update(payload, 'utf8').digest();
}

async function backfillCategoryNorm(conn) {
  if (!await hasColumn(conn, 'material', 'category_hash')) {
    console.log('>> backfill 스킵 (category_hash 컬럼 없음)');
    return;
  }
  const [rows] = await conn.query(
    `SELECT material_id AS id, site_id AS siteId, category1, category2, category3
     FROM material WHERE category_hash IS NULL`,
  );
  console.log(`>> backfill 대상: ${rows.length}건`);
  let updated = 0;
  let skipped = 0;
  for (const row of rows) {
    const norm1 = parseCategory(row.category1);
    const norm2 = parseCategory(row.category2);
    const norm3 = parseCategory(row.category3);
    const productNorm = buildProductNorm(norm1, norm2, norm3);
    const hash = computeCategoryHash(row.siteId, row.category1, row.category2, row.category3);
    const product = buildCategoryPipe(row.category1, row.category2, row.category3);
    try {
      await conn.query(
        `UPDATE material SET category1_norm=?, category2_norm=?, category3_norm=?,
         product_norm=?, category_hash=?, product=? WHERE material_id=?`,
        [norm1, norm2, norm3, productNorm, hash, product, row.id],
      );
      updated++;
    } catch (e) {
      skipped++;
      console.warn(`   skip material_id=${row.id}: ${e.message}`);
    }
  }
  console.log(`>> backfill 완료: updated=${updated}, skipped=${skipped}`);
}

async function applyLv4Lv5Permissions(conn) {
  console.log('>> Lv4/Lv5 can_view_price 설정');
  await conn.query(`UPDATE account_site SET can_view_price = 1 WHERE role = '4'`);
  await conn.query(`UPDATE account_site SET can_view_price = 1 WHERE role IN ('1','2','3')`);
  await conn.query(`UPDATE account_team SET can_view_price = 0`);
  const [siteLv4] = await conn.query(
    `SELECT COUNT(*) AS c FROM account_site WHERE role = '4' AND can_view_price = 1`,
  );
  const [teamLv5] = await conn.query(
    `SELECT COUNT(*) AS c FROM account_team WHERE can_view_price = 0`,
  );
  console.log(`   Lv4(site) 허용: ${siteLv4[0].c}건, team 전체 미허용 행: ${teamLv5[0].c}건`);
}

async function inspect(conn, label) {
  const state = {
    label,
    category1_norm: await hasColumn(conn, 'material', 'category1_norm'),
    uk_hash: await hasIndex(conn, 'material', 'uk_material_site_category_hash'),
    can_view_price: await hasColumn(conn, 'account_site', 'can_view_price'),
    can_view_unit_price: await hasColumn(conn, 'account_site', 'can_view_unit_price'),
    can_download_excel: await hasColumn(conn, 'account_site', 'can_download_excel'),
    snapshot_mr: await hasColumn(conn, 'material_request', 'category1_raw'),
    snapshot_pr: await hasColumn(conn, 'purchase_request', 'form_category1'),
  };
  if (await hasColumn(conn, 'material', 'category_hash')) {
    const [nullHash] = await conn.query(
      'SELECT COUNT(*) AS c FROM material WHERE category_hash IS NULL',
    );
    state.nullHash = nullHash[0].c;
  } else {
    state.nullHash = 'N/A';
  }
  console.log(JSON.stringify(state, null, 2));
  return state;
}

async function main() {
  const conn = await mysql.createConnection(remote);
  console.log(`연결: ${remote.host}/${remote.database}`);

  await inspect(conn, 'BEFORE');

  if (!await hasColumn(conn, 'material', 'category1_norm')) {
    await runSqlFile(conn, '001_material_category_norm_columns.sql');
  } else {
    console.log('>> 001 스킵 (norm 컬럼 존재)');
  }

  await backfillCategoryNorm(conn);

  if (!await hasIndex(conn, 'material', 'uk_material_site_category_hash')) {
    try {
      await runSqlFile(conn, '002_material_category_norm_indexes.sql');
    } catch (e) {
      console.error('>> 002 인덱스 오류 (중복 hash 가능):', e.message);
    }
  } else {
    console.log('>> 002 스킵 (인덱스 존재)');
  }

  const hasLegacy =
    (await hasColumn(conn, 'account_site', 'can_view_unit_price')) ||
    (await hasColumn(conn, 'account_site', 'can_view_amount'));

  if (!await hasColumn(conn, 'account_site', 'can_view_price')) {
    if (hasLegacy) {
      await runSqlFile(conn, '004_merge_price_permission_legacy.sql');
    } else {
      await runSqlFile(conn, '003_site_exposure_permissions.sql');
    }
  } else {
    console.log('>> 003/004 스킵 (can_view_price 존재)');
  }

  if (await hasColumn(conn, 'account_site', 'can_download_excel')) {
    await runSqlFile(conn, '006_drop_can_download_excel.sql');
  }

  if (hasLegacy) {
    await conn.query(
      `ALTER TABLE account_site DROP COLUMN IF EXISTS can_view_unit_price, DROP COLUMN IF EXISTS can_view_amount`,
    );
    await conn.query(
      `ALTER TABLE account_team DROP COLUMN IF EXISTS can_view_unit_price, DROP COLUMN IF EXISTS can_view_amount`,
    );
    console.log('>> legacy 권한 컬럼 정리 완료');
  }

  if (!await hasColumn(conn, 'material_request', 'category1_raw')) {
    await runSqlFile(conn, '005_request_category_snapshot.sql');
  } else {
    console.log('>> 005 스킵 (스냅샷 컬럼 존재)');
  }

  await applyLv4Lv5Permissions(conn);

  await inspect(conn, 'AFTER');
  await conn.end();
  console.log('완료');
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
