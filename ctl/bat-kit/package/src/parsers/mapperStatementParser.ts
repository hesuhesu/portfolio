/**
 * @file MyBatis mapper statement 파서
 * @description mapper XML에서 namespace·statement id·SQL 유형·참조 테이블 추출
 */
import fs from 'fs';
import path from 'path';

import { collectMapperFiles } from './mapperFileUtils.js';
import {
  buildPhysicalTableRegistry,
  splitPhysicalAndCteReferences,
} from './physicalTableRegistry.js';

export type MapperStatementType = 'select' | 'insert' | 'update' | 'delete';

export type MapperStatement = {
  namespace: string;
  javaMapperSimpleName: string;
  statementId: string;
  type: MapperStatementType;
  /** 물리 테이블만 (DDL/DML 증거 기준) */
  tables: string[];
  /** WITH 절 CTE·서브쿼리 별칭 */
  cteNames: string[];
  resultType?: string;
  parameterType?: string;
  mapperFile: string;
  mapperRelativePath: string;
};

export type ParseMapperStatementsOptions = {
  backendRoot?: string;
};

export type MapperStatementParseResult = {
  statements: MapperStatement[];
  mapperFiles: string[];
};

const STATEMENT_TYPES: MapperStatementType[] = [
  'select',
  'insert',
  'update',
  'delete',
];

function stripXmlTags(xml: string): string {
  return xml.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
}

function parseNamespace(raw: string): string {
  const match = raw.match(/<mapper[^>]*\bnamespace\s*=\s*["']([^"']+)["']/i);
  return match?.[1]?.trim() ?? '';
}

function parseStatementBlocks(
  raw: string,
  namespace: string,
  mapperFile: string,
  mapperRelativePath: string,
  registry: ReturnType<typeof buildPhysicalTableRegistry>,
): MapperStatement[] {
  const statements: MapperStatement[] = [];
  const javaMapperSimpleName = namespace.split('.').pop() ?? path.basename(mapperFile, '.xml');

  STATEMENT_TYPES.forEach((type) => {
    const pattern = new RegExp(
      `<${type}([^>]*)>([\\s\\S]*?)<\\/${type}>`,
      'gi',
    );
    let match = pattern.exec(raw);

    while (match) {
      const attrs = match[1];
      const body = match[2];
      const idMatch = attrs.match(/\bid\s*=\s*["']([^"']+)["']/i);
      if (!idMatch) {
        match = pattern.exec(raw);
        continue;
      }

      const resultTypeMatch = attrs.match(/\bresultType\s*=\s*["']([^"']+)["']/i);
      const parameterTypeMatch = attrs.match(
        /\bparameterType\s*=\s*["']([^"']+)["']/i,
      );
      const sql = stripXmlTags(body);
      const references = splitPhysicalAndCteReferences(sql, registry);

      statements.push({
        namespace,
        javaMapperSimpleName,
        statementId: idMatch[1],
        type,
        tables: references.physicalTables,
        cteNames: references.cteNames,
        resultType: resultTypeMatch?.[1],
        parameterType: parameterTypeMatch?.[1],
        mapperFile: path.basename(mapperFile),
        mapperRelativePath,
      });

      match = pattern.exec(raw);
    }
  });

  return statements.sort((a, b) => {
    const fileCompare = a.mapperRelativePath.localeCompare(b.mapperRelativePath);
    if (fileCompare !== 0) return fileCompare;
    const typeCompare = a.type.localeCompare(b.type);
    if (typeCompare !== 0) return typeCompare;
    return a.statementId.localeCompare(b.statementId);
  });
}

/** mapper XML 디렉터리에서 statement 단위 명세 추출 */
export function parseMapperStatements(
  mapperDir: string,
  options: ParseMapperStatementsOptions = {},
): MapperStatementParseResult {
  const mapperFiles = collectMapperFiles(mapperDir);
  const registry = buildPhysicalTableRegistry({
    mapperDir,
    backendRoot: options.backendRoot,
  });
  const statements: MapperStatement[] = [];

  mapperFiles.forEach((mapperFile) => {
    const raw = fs.readFileSync(mapperFile, 'utf-8');
    const namespace = parseNamespace(raw);
    const mapperRelativePath = path
      .relative(mapperDir, mapperFile)
      .replace(/\\/g, '/');

    statements.push(
      ...parseStatementBlocks(
        raw,
        namespace,
        mapperFile,
        mapperRelativePath,
        registry,
      ),
    );
  });

  return { statements, mapperFiles };
}
