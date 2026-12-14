/**
 * @file 물리 테이블 레지스트리
 * @description DDL·DML 증거와 CTE 별칭을 구분해 실제 DB 테이블만 집계
 */
import fs from 'fs';
import path from 'path';

import { collectMapperFiles } from './mapperFileUtils.js';

export type PhysicalTableSource = 'ddl' | 'insert' | 'delete' | 'update';

export type PhysicalTableRegistry = {
  physicalTables: Set<string>;
  cteNames: Set<string>;
  sources: Map<string, Set<PhysicalTableSource>>;
};

const RESERVED_SQL_IDENTIFIERS = new Set([
  'set',
  'select',
  'where',
  'and',
  'or',
  'on',
  'as',
  'from',
  'join',
  'inner',
  'left',
  'right',
  'outer',
  'cross',
  'lateral',
  'values',
  'dual',
  'do',
  'conflict',
  'nothing',
  'returning',
  'public',
]);

const OPTIONAL_SCHEMA = '(?:[a-z][a-z0-9_]*\\.)?';

/** `public.survey` → `survey`, SQL 예약어·스키마명 단독 참조 제외 */
export function normalizeSqlTableReference(raw: string): string | null {
  const trimmed = raw.trim().toLowerCase();
  const tableName = trimmed.includes('.')
    ? (trimmed.split('.').pop() ?? '')
    : trimmed;

  if (!tableName || !/^[a-z][a-z0-9_]*$/.test(tableName)) return null;
  if (RESERVED_SQL_IDENTIFIERS.has(tableName)) return null;
  return tableName;
}

function addNormalizedTable(
  tables: Set<string>,
  raw: string,
): string | null {
  const tableName = normalizeSqlTableReference(raw);
  if (!tableName) return null;
  tables.add(tableName);
  return tableName;
}

function stripXmlTags(xml: string): string {
  return xml.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
}

/** SQL WITH 절 CTE 이름 수집 */
export function collectCteNames(sql: string): Set<string> {
  const names = new Set<string>();
  const cteRe = /(?:\bWITH\s*|,\s*)([a-z][a-z0-9_]*)\s+AS\s*\(/gi;

  let match = cteRe.exec(sql);
  while (match) {
    names.add(match[1].toLowerCase());
    match = cteRe.exec(sql);
  }

  return names;
}

/** CREATE TABLE 대상 수집 (PostgreSQL `public.table` 지원) */
export function collectDdlTables(sql: string): Set<string> {
  const tables = new Set<string>();
  const ddlRe = new RegExp(
    `CREATE\\s+TABLE\\s+(?:IF\\s+NOT\\s+EXISTS\\s+)?${OPTIONAL_SCHEMA}([a-z][a-z0-9_]*)`,
    'gi',
  );

  let match = ddlRe.exec(sql);
  while (match) {
    addNormalizedTable(tables, match[1]);
    match = ddlRe.exec(sql);
  }

  return tables;
}

function collectMutationTablesWithSource(sql: string): Array<{
  tableName: string;
  source: PhysicalTableSource;
}> {
  const rows: Array<{ tableName: string; source: PhysicalTableSource }> = [];
  const specs: Array<{ source: PhysicalTableSource; pattern: RegExp }> = [
    {
      source: 'insert',
      pattern: new RegExp(
        `\\bINSERT\\s+INTO\\s+${OPTIONAL_SCHEMA}([a-z][a-z0-9_]*)`,
        'gi',
      ),
    },
    {
      source: 'delete',
      pattern: new RegExp(
        `\\bDELETE\\s+FROM\\s+${OPTIONAL_SCHEMA}([a-z][a-z0-9_]*)`,
        'gi',
      ),
    },
    {
      source: 'update',
      pattern: new RegExp(
        `\\bUPDATE\\s+(?!SET\\b)${OPTIONAL_SCHEMA}([a-z][a-z0-9_]*)`,
        'gi',
      ),
    },
  ];

  specs.forEach(({ source, pattern }) => {
    let match = pattern.exec(sql);
    while (match) {
      const tableName = normalizeSqlTableReference(match[1]);
      if (tableName) {
        rows.push({ tableName, source });
      }
      match = pattern.exec(sql);
    }
  });

  return rows;
}

function collectSqlFiles(rootDir: string): string[] {
  if (!fs.existsSync(rootDir)) return [];

  const files: string[] = [];

  const walk = (current: string) => {
    fs.readdirSync(current, { withFileTypes: true }).forEach((entry) => {
      const fullPath = path.join(current, entry.name);
      if (entry.isDirectory()) {
        if (['node_modules', 'target', 'dist', '.git'].includes(entry.name)) {
          return;
        }
        walk(fullPath);
        return;
      }
      if (entry.name.endsWith('.sql')) {
        files.push(fullPath);
      }
    });
  };

  walk(rootDir);
  return files.sort();
}

/** mapper 디렉터리 기준 backend 루트 추론 */
export function inferBackendRootFromMapperDir(mapperDir: string): string {
  return path.resolve(mapperDir, '../../../..');
}

function addSource(
  sources: Map<string, Set<PhysicalTableSource>>,
  tableName: string,
  source: PhysicalTableSource,
) {
  const existing = sources.get(tableName) ?? new Set<PhysicalTableSource>();
  existing.add(source);
  sources.set(tableName, existing);
}

/**
 * 물리 테이블 레지스트리 구축
 * - DDL(CREATE TABLE) 또는 DML(INSERT/DELETE/UPDATE) 증거가 있는 이름만 물리 테이블
 * - WITH 절 CTE 이름은 별도 집합으로 보관
 */
export function buildPhysicalTableRegistry(options: {
  mapperDir: string;
  backendRoot?: string;
}): PhysicalTableRegistry {
  const cteNames = new Set<string>();
  const physicalTables = new Set<string>();
  const sources = new Map<string, Set<PhysicalTableSource>>();

  const backendRoot =
    options.backendRoot ?? inferBackendRootFromMapperDir(options.mapperDir);

  collectSqlFiles(backendRoot).forEach((sqlFile) => {
    const sql = fs.readFileSync(sqlFile, 'utf-8');
    collectCteNames(sql).forEach((name) => cteNames.add(name));
    collectDdlTables(sql).forEach((tableName) => {
      physicalTables.add(tableName);
      addSource(sources, tableName, 'ddl');
    });
  });

  collectMapperFiles(options.mapperDir).forEach((mapperFile) => {
    const sql = stripXmlTags(fs.readFileSync(mapperFile, 'utf-8'));
    collectCteNames(sql).forEach((name) => cteNames.add(name));

    collectMutationTablesWithSource(sql).forEach(({ tableName, source }) => {
      if (cteNames.has(tableName)) return;
      physicalTables.add(tableName);
      addSource(sources, tableName, source);
    });
  });

  cteNames.forEach((cte) => {
    physicalTables.delete(cte);
    sources.delete(cte);
  });

  return { physicalTables, cteNames, sources };
}

/** 물리 테이블 여부 */
export function isPhysicalTable(
  tableName: string,
  registry: PhysicalTableRegistry,
): boolean {
  const normalized = tableName.toLowerCase();
  return (
    registry.physicalTables.has(normalized) &&
    !registry.cteNames.has(normalized)
  );
}

/** SQL에서 참조된 이름 중 물리 테이블·CTE 분리 */
export function splitPhysicalAndCteReferences(
  sql: string,
  registry: PhysicalTableRegistry,
): { physicalTables: string[]; cteNames: string[] } {
  const referenced = new Set<string>();
  const patterns = [
    new RegExp(`\\bFROM\\s+${OPTIONAL_SCHEMA}([a-z][a-z0-9_]*)`, 'gi'),
    new RegExp(`\\bJOIN\\s+${OPTIONAL_SCHEMA}([a-z][a-z0-9_]*)`, 'gi'),
    new RegExp(`\\bUPDATE\\s+(?!SET\\b)${OPTIONAL_SCHEMA}([a-z][a-z0-9_]*)`, 'gi'),
    new RegExp(`\\bINTO\\s+${OPTIONAL_SCHEMA}([a-z][a-z0-9_]*)`, 'gi'),
  ];

  patterns.forEach((pattern) => {
    let match = pattern.exec(sql);
    while (match) {
      const tableName = normalizeSqlTableReference(match[1]);
      if (tableName) referenced.add(tableName);
      match = pattern.exec(sql);
    }
  });

  const statementCtes = collectCteNames(sql);
  const physicalTables: string[] = [];
  const cteNames: string[] = [];

  referenced.forEach((name) => {
    if (statementCtes.has(name) || registry.cteNames.has(name)) {
      cteNames.push(name);
      return;
    }
    if (isPhysicalTable(name, registry)) {
      physicalTables.push(name);
    }
  });

  statementCtes.forEach((name) => {
    if (!cteNames.includes(name)) {
      cteNames.push(name);
    }
  });

  return {
    physicalTables: [...new Set(physicalTables)].sort(),
    cteNames: [...new Set(cteNames)].sort(),
  };
}
