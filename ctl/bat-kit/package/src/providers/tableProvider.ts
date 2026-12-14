import fs from 'fs';
import path from 'path';

import { requireOptionPath } from '../pathResolver.js';
import { parseJavaModels } from '../parsers/javaModelParser.js';
import type { JavaModel } from '../parsers/javaModelParser.js';
import {
  tableNameToModelName,
  type MybatisParseResult,
} from '../parsers/mybatisParser.js';
import { resolveDocumentSchema } from '../schema/schemaResolver.js';
import { renderTableHtml } from '../table/renderTableHtml.js';
import type { DocProvider } from '../types.js';

function resolvePaths(projectRoot: string, options: Record<string, unknown>) {
  const mapperDir = path.resolve(
    projectRoot,
    requireOptionPath(
      options,
      'mapperDir',
      'backendDir 또는 providers[table].options.mapperDir',
    ),
  );
  const modelDir = path.resolve(
    projectRoot,
    requireOptionPath(
      options,
      'modelDir',
      'providers[table].options.modelDir',
    ),
  );

  return { mapperDir, modelDir };
}

function linkedModels(
  models: JavaModel[],
  parsed: MybatisParseResult,
): JavaModel[] {
  const physicalNames = new Set(parsed.tables.keys());
  return models.filter((model) => physicalNames.has(model.tableName));
}

function isDbSchemaSource(label?: string): boolean {
  return Boolean(
    label?.startsWith('MariaDB') ||
      label?.startsWith('MySQL') ||
      label?.startsWith('PostgreSQL'),
  );
}

function renderTableFootnote(
  parsed: MybatisParseResult,
  schemaSourceLabel?: string,
): string[] {
  if (isDbSchemaSource(schemaSourceLabel)) {
    return [
      '',
      `> **집계 기준**: ${schemaSourceLabel} information_schema 실제 테이블·컬럼입니다.`,
    ];
  }

  const excludedCtes = [...parsed.registry.cteNames].sort();
  const lines = [
    '',
    '> **집계 기준**: DDL 또는 DML 증거가 있는 물리 테이블만 포함합니다.',
  ];
  if (excludedCtes.length) {
    lines.push(
      `> 제외된 CTE·별칭: ${excludedCtes.map((name) => `\`${name}\``).join(', ')}`,
    );
  }
  return lines;
}

function formatColumnType(
  sqlType: string | undefined,
  javaType: string | undefined,
): string {
  if (sqlType && javaType && sqlType !== javaType) {
    return `${sqlType} (${javaType})`;
  }
  return sqlType ?? javaType ?? '-';
}

function renderTableMarkdown(
  parsed: MybatisParseResult,
  models: JavaModel[],
  schemaSourceLabel?: string,
): string {
  const generatedAt = new Date().toISOString();
  const modelByTable = new Map(models.map((model) => [model.tableName, model]));
  const physicalModels = linkedModels(models, parsed);

  const lines = [
    '# 테이블 정의서 (물리 테이블)',
    '',
    `> 생성 시각: ${generatedAt}`,
    '',
    isDbSchemaSource(schemaSourceLabel)
      ? `${schemaSourceLabel} 실제 DB 컬럼 타입과 Java Model @Schema 설명을 병합한 문서입니다.`
      : 'DDL·DML로 확인된 물리 테이블에 대해 MyBatis 컬럼과 Java Model `@Schema` 설명을 병합한 문서입니다.',
    ...renderTableFootnote(parsed, schemaSourceLabel),
    '',
    ...(schemaSourceLabel ? [`- **스키마 출처**: ${schemaSourceLabel}`] : []),
    `- **물리 테이블 수**: ${parsed.tables.size}`,
    `- **연동 Java Model 수**: ${physicalModels.length}`,
    '',
    '## 목차',
    '',
  ];

  [...parsed.tables.keys()]
    .sort()
    .forEach((tableName) => {
      lines.push(`- [${tableName}](#${tableName.replace(/_/g, '-')})`);
    });

  lines.push('', '---', '');

  [...parsed.tables.values()]
    .sort((a, b) => a.name.localeCompare(b.name))
    .forEach((table) => {
      const model =
        modelByTable.get(table.name) ??
        modelByTable.get(tableNameToModelName(table.name).toLowerCase());

      lines.push(`## ${table.name}`, '');

      if (model) {
        lines.push(`- **Java Model**: \`${model.className}\``);
        lines.push(
          `- **소스**: \`${path.basename(model.filePath)}\``,
        );
      }

      lines.push(
        `- **mapper 참조**: ${[...table.mapperFiles].map((file) => path.basename(file)).join(', ') || '-'}`,
      );
      lines.push('');
      lines.push('| 컬럼 | 타입 | 설명 | FK | PK | 출처 |');
      lines.push('| --- | --- | --- | --- | --- | --- |');

      const modelFieldMap = new Map(
        (model?.fields ?? []).map((field) => [field.name, field]),
      );

      const columnNames = new Set([
        ...table.columns.keys(),
        ...modelFieldMap.keys(),
      ]);

      [...columnNames]
        .sort()
        .forEach((columnName) => {
          const sqlColumn = table.columns.get(columnName);
          const modelField = modelFieldMap.get(columnName);
          const source = `${sqlColumn ? 'SQL' : ''}${sqlColumn && modelField ? '+' : ''}${modelField ? 'Model' : ''}`;

          lines.push(
            `| ${columnName} | ${formatColumnType(sqlColumn?.pgType, modelField?.javaType)} | ${modelField?.description ?? '-'} | ${sqlColumn?.inferredFk ?? '-'} | ${sqlColumn?.isPrimaryKey ? 'Y' : '-'} | ${source || '-'} |`,
          );
        });

      lines.push('');
    });

  return `${lines.join('\n')}\n`;
}

export const tableProvider: DocProvider = {
  id: 'table',
  label: '테이블 정의서',
  description:
    '실제 DB(MariaDB/PostgreSQL) 또는 MyBatis 기반 테이블·컬럼 정의서를 생성합니다.',
  formats: [
    { id: 'md', label: 'Markdown', fileName: 'table-spec.md' },
    { id: 'html', label: 'Interactive HTML', fileName: 'table-spec.html' },
  ],

  async discover(ctx) {
    const { mapperDir, modelDir } = resolvePaths(ctx.projectRoot, ctx.options);
    const warnings: string[] = [];

    if (!fs.existsSync(mapperDir)) {
      warnings.push(`mapper 디렉터리 없음: ${mapperDir}`);
    }
    if (!fs.existsSync(modelDir)) {
      warnings.push(`model 디렉터리 없음: ${modelDir}`);
    }

    if (!fs.existsSync(mapperDir) && !fs.existsSync(modelDir)) {
      return {
        providerId: 'table',
        providerLabel: '테이블 정의서',
        status: 'missing',
        summary: 'mapper/model 소스를 찾지 못했습니다.',
        items: [],
        warnings,
      };
    }

    const { parsed, schemaSourceLabel, warnings: schemaWarnings } =
      await resolveDocumentSchema(ctx.projectRoot, ctx.options);
    const models = fs.existsSync(modelDir) ? parseJavaModels(modelDir) : [];
    const physicalModels = linkedModels(models, parsed);

    return {
      providerId: 'table',
      providerLabel: '테이블 정의서',
      status: parsed.tables.size || physicalModels.length ? 'ok' : 'partial',
      summary: `${parsed.tables.size} physical tables · ${physicalModels.length} linked models`,
      items: [
        { label: 'schemaSource', value: schemaSourceLabel },
        { label: 'mapperDir', value: mapperDir },
        { label: 'modelDir', value: modelDir },
        { label: 'tables', value: String(parsed.tables.size) },
        { label: 'models', value: models.map((m) => m.className).join(', ') },
      ],
      warnings: [...warnings, ...(schemaWarnings ?? [])].length
        ? [...warnings, ...(schemaWarnings ?? [])]
        : undefined,
    };
  },

  async generate(ctx, formatIds) {
    const projectName = String(ctx.options.projectName ?? 'Project');
    const { modelDir } = resolvePaths(ctx.projectRoot, ctx.options);

    const { parsed, schemaSourceLabel } = await resolveDocumentSchema(
      ctx.projectRoot,
      ctx.options,
    );
    const models = fs.existsSync(modelDir) ? parseJavaModels(modelDir) : [];
    const outputs = [];

    if (formatIds.includes('md')) {
      outputs.push({
        fileName: 'table-spec.md',
        content: renderTableMarkdown(parsed, models, schemaSourceLabel),
      });
    }

    if (formatIds.includes('html')) {
      outputs.push({
        fileName: 'table-spec.html',
        content: renderTableHtml(projectName, parsed, models, schemaSourceLabel),
      });
    }

    return outputs;
  },
};
