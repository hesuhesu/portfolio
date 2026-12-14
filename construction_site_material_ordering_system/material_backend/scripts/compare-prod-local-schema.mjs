import mysql from 'mysql2/promise';

const remote = {
  host: '133.186.132.127',
  port: 3306,
  user: 'leedaeri',
  password: 'rhksflrhtn123!@#',
  database: 'material',
};

const local = {
  host: '192.168.0.6',
  port: 3306,
  user: 'devuser',
  password: 'g9dev1!',
  database: 'material',
};

async function cols(conn, db, table) {
  const [r] = await conn.query(
    `SELECT COLUMN_NAME, COLUMN_TYPE, IS_NULLABLE, COLUMN_DEFAULT, COLUMN_COMMENT
     FROM information_schema.COLUMNS
     WHERE TABLE_SCHEMA=? AND TABLE_NAME=? ORDER BY ORDINAL_POSITION`,
    [db, table],
  );
  return r;
}

async function counts(conn) {
  const tables = ['material', 'account_site', 'account_team', 'material_request', 'purchase_request'];
  const out = {};
  for (const t of tables) {
    const [r] = await conn.query(`SELECT COUNT(*) AS c FROM ${t}`);
    out[t] = r[0].c;
  }
  return out;
}

async function roleStats(conn) {
  const [site] = await conn.query(
    `SELECT role, COUNT(*) c, SUM(can_view_price) allowed FROM account_site GROUP BY role ORDER BY role`,
  );
  const [team] = await conn.query(
    `SELECT COUNT(*) total, SUM(can_view_price) allowed FROM account_team`,
  );
  return { site, team: team[0] };
}

const rConn = await mysql.createConnection(remote);
const lConn = await mysql.createConnection(local);

console.log('=== row counts ===');
console.log('remote', await counts(rConn));
console.log('local', await counts(lConn));

console.log('\n=== remote role / can_view_price ===');
console.log(JSON.stringify(await roleStats(rConn), null, 2));

const tables = ['material', 'account_site', 'account_team', 'material_request', 'purchase_request'];
for (const t of tables) {
  const rc = await cols(rConn, 'material', t);
  const lc = await cols(lConn, 'material', t);
  const rNames = rc.map((c) => c.COLUMN_NAME);
  const lNames = lc.map((c) => c.COLUMN_NAME);
  const onlyR = rNames.filter((n) => !lNames.includes(n));
  const onlyL = lNames.filter((n) => !rNames.includes(n));
  if (onlyR.length || onlyL.length) {
    console.log(`\n=== column diff: ${t} ===`);
    if (onlyR.length) console.log('only remote:', onlyR);
    if (onlyL.length) console.log('only local:', onlyL);
  }
}

await rConn.end();
await lConn.end();
