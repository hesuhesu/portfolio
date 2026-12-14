/**
 * @file PostgreSQL 스키마 로더
 * @description information_schema 기반 실제 DB 테이블·컬럼·FK 로드 (pg 패키지 필요)
 */
import type {
  MybatisParseResult,
  ParsedTable,
  TableColumn,
  TableRelation,
} from './mybatisParser.js';
import type { PhysicalTableRegistry } from './physicalTableRegistry.js';
import type { DatabaseConnectionConfig } from './springDatasourceParser.js';

type ColumnRow = {
  table_name: string;
  column_name: string;
  data_type: string;
  udt_name: string;
  is_nullable: string;
};

type PkRow = {
  table_name: string;
  column_name: string;
};

type FkRow = {
  from_table: string;
  from_column: string;
  to_table: string;
  to_column: string;
  constraint_name: string;
};

function emptyPhysicalRegistry(): PhysicalTableRegistry {
  return {
    physicalTables: new Set(),
    cteNames: new Set(),
    sources: new Map(),
  };
}

function pgTypeLabel(row: ColumnRow): string {
  if (row.data_type === 'USER-DEFINED') return row.udt_name;
  if (row.data_type === 'ARRAY') return `${row.udt_name}[]`;
  return row.data_type;
}

/** PostgreSQL catalog 에서 public 스키마 물리 테이블 스키마 로드 */
export async function loadPostgresSchema(
  config: DatabaseConnectionConfig,
): Promise<MybatisParseResult> {
  let pgModule: { Client: new (config: Record<string, unknown>) => PgClient };
  try {
    pgModule = (await import('pg')) as {
      Client: new (config: Record<string, unknown>) => PgClient;
    };
  } catch {
    throw new Error(
      'PostgreSQL 스키마 로드에 pg 패키지가 필요합니다: cd package && npm install pg',
    );
  }

  const schema = config.schema ?? 'public';
  const client = new pgModule.Client({
    host: config.host,
    port: config.port,
    database: config.database,
    user: config.user,
    password: config.password,
  });

  await client.connect();

  try {
    const tablesResult = await client.query(
      `
        SELECT table_name
        FROM information_schema.tables
        WHERE table_schema = $1
          AND table_type = 'BASE TABLE'
        ORDER BY table_name
      `,
      [schema],
    );

    const columnsResult = await client.query(
      `
        SELECT table_name, column_name, data_type, udt_name, is_nullable
        FROM information_schema.columns
        WHERE table_schema = $1
        ORDER BY table_name, ordinal_position
      `,
      [schema],
    );

    const pkResult = await client.query(
      `
        SELECT tc.table_name, kcu.column_name
        FROM information_schema.table_constraints tc
        JOIN information_schema.key_column_usage kcu
          ON tc.constraint_name = kcu.constraint_name
         AND tc.table_schema = kcu.table_schema
        WHERE tc.table_schema = $1
          AND tc.constraint_type = 'PRIMARY KEY'
      `,
      [schema],
    );

    const fkResult = await client.query(
      `
        SELECT
          tc.table_name AS from_table,
          kcu.column_name AS from_column,
          ccu.table_name AS to_table,
          ccu.column_name AS to_column,
          tc.constraint_name
        FROM information_schema.table_constraints tc
        JOIN information_schema.key_column_usage kcu
          ON tc.constraint_name = kcu.constraint_name
         AND tc.table_schema = kcu.table_schema
        JOIN information_schema.constraint_column_usage ccu
          ON ccu.constraint_name = tc.constraint_name
         AND ccu.table_schema = tc.table_schema
        WHERE tc.constraint_type = 'FOREIGN KEY'
          AND tc.table_schema = $1
      `,
      [schema],
    );

    const tableRows = tablesResult.rows as Array<{ table_name: string }>;
    const columnRows = columnsResult.rows as ColumnRow[];
    const pkRows = pkResult.rows as PkRow[];
    const fkRows = fkResult.rows as FkRow[];

    const pkSet = new Set(
      pkRows.map((row) => `${row.table_name}.${row.column_name}`),
    );

    const tables = new Map<string, ParsedTable>();

    tableRows.forEach((row) => {
      tables.set(row.table_name, {
        name: row.table_name,
        columns: new Map(),
        mapperFiles: new Set(['postgres:information_schema']),
      });
    });

    columnRows.forEach((row) => {
      const table = tables.get(row.table_name);
      if (!table) return;

      const column: TableColumn = {
        name: row.column_name,
        pgType: pgTypeLabel(row),
        description: pgTypeLabel(row),
        isPrimaryKey: pkSet.has(`${row.table_name}.${row.column_name}`),
      };

      table.columns.set(row.column_name, column);
    });

    const relations: TableRelation[] = fkRows.map((row) => ({
      fromTable: row.from_table,
      fromColumn: row.from_column,
      toTable: row.to_table,
      toColumn: row.to_column,
      source: `FK ${row.constraint_name}`,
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
      mapperFiles: [`postgres://${config.host}:${config.port}/${config.database}`],
      registry: emptyPhysicalRegistry(),
    };
  } finally {
    await client.end();
  }
}

type PgClient = {
  connect(): Promise<void>;
  end(): Promise<void>;
  query(sql: string, params?: unknown[]): Promise<{ rows: unknown[] }>;
};
