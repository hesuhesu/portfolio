import fs from 'fs';
import path from 'path';

import { collectMapperFiles } from './mapperFileUtils.js';
import {
  buildPhysicalTableRegistry,
  isPhysicalTable,
  normalizeSqlTableReference,
  type PhysicalTableRegistry,
} from './physicalTableRegistry.js';

const OPTIONAL_SCHEMA = '(?:[a-z][a-z0-9_]*\\.)?';

export { collectMapperFiles } from './mapperFileUtils.js';

export type TableColumn = {
  name: string;
  description?: string;
  inferredFk?: string;
  /** information_schema 실제 DB 타입 (MariaDB/PostgreSQL) */
  pgType?: string;
  isPrimaryKey?: boolean;
};

export type TableRelation = {
  fromTable: string;
  fromColumn: string;
  toTable: string;
  toColumn: string;
  source: string;
};

export type ParsedTable = {
  name: string;
  columns: Map<string, TableColumn>;
  mapperFiles: Set<string>;
};

export type MybatisParseResult = {
  tables: Map<string, ParsedTable>;
  relations: TableRelation[];
  mapperFiles: string[];
  /** 물리 테이블 판별에 사용된 레지스트리 (문서 각주·디버그용) */
  registry: PhysicalTableRegistry;
};

function stripXmlTags(xml: string): string {
  return xml.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
}

function ensureTable(
  tables: Map<string, ParsedTable>,
  tableName: string,
  mapperFile: string,
): ParsedTable {
  const existing = tables.get(tableName);
  if (existing) {
    existing.mapperFiles.add(mapperFile);
    return existing;
  }

  const created: ParsedTable = {
    name: tableName,
    columns: new Map(),
    mapperFiles: new Set([mapperFile]),
  };
  tables.set(tableName, created);
  return created;
}

/** PostgreSQL 따옴표 식별자(`"source"`)·공백 정규화 */
function normalizeSqlColumnName(columnName: string): string {
  return columnName
    .trim()
    .toLowerCase()
    .replace(/^["']|["']$/g, '');
}

function addColumn(
  table: ParsedTable,
  columnName: string,
  inferredFk?: string,
) {
  const normalized = normalizeSqlColumnName(columnName);
  if (!normalized || normalized === '*') return;

  const existing = table.columns.get(normalized);
  if (existing) {
    if (inferredFk && !existing.inferredFk) {
      existing.inferredFk = inferredFk;
    }
    return;
  }

  table.columns.set(normalized, {
    name: normalized,
    inferredFk,
  });
}

function inferFkTarget(columnName: string, tableNames: Set<string>): string | undefined {
  if (!columnName.endsWith('_id')) return undefined;

  const base = columnName.slice(0, -3);
  if (tableNames.has(base)) return base;

  const singularCandidates = [
    base,
    base.replace(/ies$/, 'y'),
    base.replace(/ses$/, 's'),
    base.replace(/s$/, ''),
  ];

  return singularCandidates.find((candidate) => tableNames.has(candidate));
}

function parseInsertColumns(sql: string, tables: Map<string, ParsedTable>, mapperFile: string) {
  const insertRe = new RegExp(
    `INSERT\\s+INTO\\s+${OPTIONAL_SCHEMA}([a-z][a-z0-9_]*)\\s*\\(([^)]+)\\)`,
    'gi',
  );

  let match = insertRe.exec(sql);
  while (match) {
    const tableName = normalizeSqlTableReference(match[1]);
    if (!tableName) {
      match = insertRe.exec(sql);
      continue;
    }
    const table = ensureTable(tables, tableName, mapperFile);
    const columns = match[2]
      .split(',')
      .map((col) => col.trim().toLowerCase())
      .filter(Boolean);

    const tableNames = new Set(tables.keys());
    columns.forEach((column) => {
      addColumn(table, column, inferFkTarget(column, tableNames));
    });

    match = insertRe.exec(sql);
  }
}

function parseFromJoinTables(sql: string, tables: Map<string, ParsedTable>, mapperFile: string) {
  const fromJoinRe = new RegExp(
    `\\b(?:FROM|JOIN|UPDATE)\\s+(?!SET\\b)${OPTIONAL_SCHEMA}([a-z][a-z0-9_]*)(?:\\s+(?:AS\\s+)?([a-z][a-z0-9_]*))?`,
    'gi',
  );

  let match = fromJoinRe.exec(sql);
  while (match) {
    const tableName = normalizeSqlTableReference(match[1]);
    if (tableName) {
      ensureTable(tables, tableName, mapperFile);
    }
    match = fromJoinRe.exec(sql);
  }
}

function buildAliasMap(sql: string): Map<string, string> {
  const aliasMap = new Map<string, string>();
  const tableAliasRe = new RegExp(
    `\\b(?:FROM|JOIN|UPDATE)\\s+(?!SET\\b)${OPTIONAL_SCHEMA}([a-z][a-z0-9_]*)(?:\\s+(?:AS\\s+)?([a-z][a-z0-9_]*))?`,
    'gi',
  );

  let match = tableAliasRe.exec(sql);
  while (match) {
    const tableName = normalizeSqlTableReference(match[1]);
    if (!tableName) {
      match = tableAliasRe.exec(sql);
      continue;
    }
    const alias = (match[2] ?? tableName).toLowerCase();
    aliasMap.set(alias, tableName);
    match = tableAliasRe.exec(sql);
  }

  return aliasMap;
}

function parseQualifiedColumns(
  sql: string,
  tables: Map<string, ParsedTable>,
  mapperFile: string,
) {
  const aliasMap = buildAliasMap(sql);
  const qualColRe = /\b([a-z][a-z0-9_]*)\.([a-z][a-z0-9_]*)\b/gi;
  const tableNames = new Set(tables.keys());

  let match = qualColRe.exec(sql);
  while (match) {
    const alias = match[1].toLowerCase();
    const columnName = match[2].toLowerCase();
    const tableName = aliasMap.get(alias) ?? alias;
    const table = tables.get(tableName);

    if (table) {
      addColumn(table, columnName, inferFkTarget(columnName, tableNames));
      table.mapperFiles.add(mapperFile);
    }

    match = qualColRe.exec(sql);
  }
}

function parseJoinRelations(
  sql: string,
  mapperFile: string,
  relations: TableRelation[],
) {
  const aliasMap = buildAliasMap(sql);
  const joinCondRe =
    /([a-z][a-z0-9_]*)\.([a-z][a-z0-9_]*)\s*=\s*([a-z][a-z0-9_]*)\.([a-z][a-z0-9_]*)/gi;

  let match = joinCondRe.exec(sql);
  while (match) {
    const [, leftAlias, leftCol, rightAlias, rightCol] = match;
    const leftTable = aliasMap.get(leftAlias.toLowerCase()) ?? leftAlias.toLowerCase();
    const rightTable =
      aliasMap.get(rightAlias.toLowerCase()) ?? rightAlias.toLowerCase();

    if (leftCol.toLowerCase().endsWith('_id')) {
      relations.push({
        fromTable: leftTable,
        fromColumn: leftCol.toLowerCase(),
        toTable: rightTable,
        toColumn: rightCol.toLowerCase(),
        source: path.basename(mapperFile),
      });
    }

    if (rightCol.toLowerCase().endsWith('_id')) {
      relations.push({
        fromTable: rightTable,
        fromColumn: rightCol.toLowerCase(),
        toTable: leftTable,
        toColumn: leftCol.toLowerCase(),
        source: path.basename(mapperFile),
      });
    }

    match = joinCondRe.exec(sql);
  }
}

export type ParseMybatisMappersOptions = {
  backendRoot?: string;
};

export function parseMybatisMappers(
  mapperDir: string,
  options: ParseMybatisMappersOptions = {},
): MybatisParseResult {
  const mapperFiles = collectMapperFiles(mapperDir);
  const registry = buildPhysicalTableRegistry({
    mapperDir,
    backendRoot: options.backendRoot,
  });
  const tables = new Map<string, ParsedTable>();
  const relations: TableRelation[] = [];

  mapperFiles.forEach((mapperFile) => {
    const raw = fs.readFileSync(mapperFile, 'utf-8');
    const sql = stripXmlTags(raw);

    parseFromJoinTables(sql, tables, mapperFile);
    parseInsertColumns(sql, tables, mapperFile);
    parseQualifiedColumns(sql, tables, mapperFile);
    parseJoinRelations(sql, mapperFile, relations);
  });

  const filteredTables = new Map(
    [...tables.entries()].filter(([tableName]) =>
      isPhysicalTable(tableName, registry),
    ),
  );

  const filteredRelations = relations.filter(
    (relation) =>
      isPhysicalTable(relation.fromTable, registry) &&
      isPhysicalTable(relation.toTable, registry),
  );

  return {
    tables: filteredTables,
    relations: filteredRelations,
    mapperFiles,
    registry,
  };
}

export function tableNameToModelName(tableName: string): string {
  return tableName
    .split('_')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join('');
}
