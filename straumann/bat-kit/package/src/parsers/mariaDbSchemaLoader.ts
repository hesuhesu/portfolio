/**
 * @file MariaDB/MySQL 스키마 로더
 * @description information_schema 기반 실제 DB 테이블·컬럼·FK 로드
 */
import mysql from 'mysql2/promise';

import type {
  MybatisParseResult,
  ParsedTable,
  TableColumn,
  TableRelation,
} from './mybatisParser.js';
import type { PhysicalTableRegistry } from './physicalTableRegistry.js';
import type { DatabaseConnectionConfig } from './springDatasourceParser.js';

type ColumnRow = {
  TABLE_NAME: string;
  COLUMN_NAME: string;
  DATA_TYPE: string;
  COLUMN_TYPE: string;
  IS_NULLABLE: string;
};

type TableRow = {
  TABLE_NAME: string;
};

type PkRow = {
  TABLE_NAME: string;
  COLUMN_NAME: string;
};

type FkRow = {
  FROM_TABLE: string;
  FROM_COLUMN: string;
  TO_TABLE: string;
  TO_COLUMN: string;
  CONSTRAINT_NAME: string;
};

/** DB 직접 로드 시 물리 테이블 레지스트리는 빈 값 (CTE 제외 로직 미적용) */
function emptyPhysicalRegistry(): PhysicalTableRegistry {
  return {
    physicalTables: new Set(),
    cteNames: new Set(),
    sources: new Map(),
  };
}

function mariaTypeLabel(row: ColumnRow): string {
  return row.COLUMN_TYPE || row.DATA_TYPE;
}

/** MariaDB/MySQL catalog 에서 스키마 로드 */
export async function loadMariaDbSchema(
  config: DatabaseConnectionConfig,
): Promise<MybatisParseResult> {
  const connection = await mysql.createConnection({
    host: config.host,
    port: config.port,
    database: config.database,
    user: config.user,
    password: config.password,
  });

  try {
    const schema = config.database;

    const [tablesResult] = await connection.query(
      `
        SELECT TABLE_NAME
        FROM information_schema.TABLES
        WHERE TABLE_SCHEMA = ?
          AND TABLE_TYPE = 'BASE TABLE'
        ORDER BY TABLE_NAME
      `,
      [schema],
    );

    const [columnsResult] = await connection.query(
      `
        SELECT TABLE_NAME, COLUMN_NAME, DATA_TYPE, COLUMN_TYPE, IS_NULLABLE
        FROM information_schema.COLUMNS
        WHERE TABLE_SCHEMA = ?
        ORDER BY TABLE_NAME, ORDINAL_POSITION
      `,
      [schema],
    );

    const [pkResult] = await connection.query(
      `
        SELECT tc.TABLE_NAME, kcu.COLUMN_NAME
        FROM information_schema.TABLE_CONSTRAINTS tc
        JOIN information_schema.KEY_COLUMN_USAGE kcu
          ON tc.CONSTRAINT_NAME = kcu.CONSTRAINT_NAME
         AND tc.TABLE_SCHEMA = kcu.TABLE_SCHEMA
         AND tc.TABLE_NAME = kcu.TABLE_NAME
        WHERE tc.TABLE_SCHEMA = ?
          AND tc.CONSTRAINT_TYPE = 'PRIMARY KEY'
      `,
      [schema],
    );

    const [fkResult] = await connection.query(
      `
        SELECT
          kcu.TABLE_NAME AS FROM_TABLE,
          kcu.COLUMN_NAME AS FROM_COLUMN,
          kcu.REFERENCED_TABLE_NAME AS TO_TABLE,
          kcu.REFERENCED_COLUMN_NAME AS TO_COLUMN,
          kcu.CONSTRAINT_NAME
        FROM information_schema.KEY_COLUMN_USAGE kcu
        WHERE kcu.TABLE_SCHEMA = ?
          AND kcu.REFERENCED_TABLE_NAME IS NOT NULL
      `,
      [schema],
    );

    const tableRows = tablesResult as TableRow[];
    const columnRows = columnsResult as ColumnRow[];
    const pkRows = pkResult as PkRow[];
    const fkRows = fkResult as FkRow[];

    const pkSet = new Set(
      pkRows.map((row) => `${row.TABLE_NAME}.${row.COLUMN_NAME}`),
    );

    const tables = new Map<string, ParsedTable>();

    tableRows.forEach((row) => {
      tables.set(row.TABLE_NAME, {
        name: row.TABLE_NAME,
        columns: new Map(),
        mapperFiles: new Set(['mariadb:information_schema']),
      });
    });

    columnRows.forEach((row) => {
      const table = tables.get(row.TABLE_NAME);
      if (!table) return;

      const column: TableColumn = {
        name: row.COLUMN_NAME,
        pgType: mariaTypeLabel(row),
        description: mariaTypeLabel(row),
        isPrimaryKey: pkSet.has(`${row.TABLE_NAME}.${row.COLUMN_NAME}`),
      };

      table.columns.set(row.COLUMN_NAME, column);
    });

    const relations: TableRelation[] = fkRows.map((row) => ({
      fromTable: row.FROM_TABLE,
      fromColumn: row.FROM_COLUMN,
      toTable: row.TO_TABLE,
      toColumn: row.TO_COLUMN,
      source: `FK ${row.CONSTRAINT_NAME}`,
    }));

    relations.forEach((relation) => {
      const table = tables.get(relation.fromTable);
      const column = table?.columns.get(relation.fromColumn);
      if (column) {
        column.inferredFk = `${relation.toTable}.${relation.toColumn}`;
      }
    });

    return {
      tables,
      relations,
      mapperFiles: [`mariadb://${config.host}:${config.port}/${config.database}`],
      registry: emptyPhysicalRegistry(),
    };
  } finally {
    await connection.end();
  }
}
