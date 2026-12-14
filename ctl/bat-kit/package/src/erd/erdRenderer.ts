import path from 'path';

import { formatGeneratedDate, renderPortalBackNav } from '../shared/htmlUtils.js';

import {
  parseJavaModels,
  type JavaModel,
} from '../parsers/javaModelParser.js';
import {
  tableNameToModelName,
  type MybatisParseResult,
  type ParsedTable,
  type TableRelation,
} from '../parsers/mybatisParser.js';
import { mapSqlTypeToMermaid } from '../parsers/sqlTypeUtils.js';

export type ErdRenderContext = {
  parsed: MybatisParseResult;
  models: JavaModel[];
  projectName?: string;
  /** resolveDocumentSchema 가 반환한 DB/MyBatis 출처 라벨 */
  schemaSourceLabel?: string;
};

export function uniqueRelations(relations: TableRelation[]): TableRelation[] {
  const seen = new Set<string>();

  return relations.filter((relation) => {
    const key = `${relation.fromTable}.${relation.fromColumn}->${relation.toTable}.${relation.toColumn}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

export function filterFkRelations(relations: TableRelation[]): TableRelation[] {
  // information_schema FK 제약은 그대로 사용 (mapper 역추론 휴리스틱 생략)
  if (relations.some((relation) => relation.source.startsWith('FK '))) {
    return uniqueRelations(relations);
  }

  return relations.filter((relation) => {
    if (relation.toColumn === 'id') return true;
    if (relation.fromColumn.endsWith('_id') && relation.toColumn === relation.fromColumn) {
      return false;
    }
    return relation.fromColumn.endsWith('_id');
  });
}

function simplifyJavaType(javaType: string): string {
  const map: Record<string, string> = {
    String: 'string',
    Integer: 'int',
    int: 'int',
    Long: 'bigint',
    long: 'bigint',
    Boolean: 'bool',
    boolean: 'bool',
    LocalDate: 'date',
    LocalDateTime: 'datetime',
    BigDecimal: 'decimal',
  };

  const base = javaType.replace(/<.*>/, '').trim();
  if (map[base]) return map[base];
  if (/^[A-Z]/.test(base)) return 'enum';
  return base.toLowerCase();
}

function dedupeColumnNames(columnNames: string[]): string[] {
  const sorted = [...columnNames].sort();
  return sorted.filter((column) => {
    if (column.includes('_')) return true;
    const compact = column.replace(/_/g, '');
    return !sorted.some(
      (other) =>
        other !== column &&
        other.includes('_') &&
        other.replace(/_/g, '') === compact,
    );
  });
}

function modelByTable(models: JavaModel[]): Map<string, JavaModel> {
  const map = new Map<string, JavaModel>();
  models.forEach((model) => {
    map.set(model.tableName.toLowerCase(), model);
    map.set(tableNameToModelName(model.tableName).toLowerCase(), model);
  });
  return map;
}

function columnMeta(
  table: ParsedTable,
  columnName: string,
  models: JavaModel[],
): { type: string; label: string; badges: string[] } {
  const model = modelByTable(models).get(table.name);
  const field = model?.fields.find((item) => item.name === columnName);
  const sqlColumn = table.columns.get(columnName);
  const badges: string[] = [];

  if (sqlColumn?.isPrimaryKey || columnName === 'id') badges.push('PK');
  if (sqlColumn?.inferredFk) badges.push('FK');

  const type = field
    ? simplifyJavaType(field.javaType)
    : mapSqlTypeToMermaid(sqlColumn?.pgType ?? sqlColumn?.description ?? 'string');
  const desc = field?.description?.trim();
  const label = desc ? `${columnName} "${desc}"` : columnName;

  return { type, label, badges };
}

const DOMAIN_LABELS: Record<string, string> = {
  core: 'Core',
};

function domainLabel(domain: string): string {
  return DOMAIN_LABELS[domain] ?? domain.charAt(0).toUpperCase() + domain.slice(1);
}

/** mapper 테이블명 접두사 기준 도메인 그룹 (물리 테이블만 입력됨) */
export function groupTablesByDomain(
  tables: Map<string, ParsedTable>,
): Map<string, ParsedTable[]> {
  const groups = new Map<string, ParsedTable[]>();

  [...tables.values()]
    .sort((a, b) => a.name.localeCompare(b.name))
    .forEach((table) => {
      const underscore = table.name.indexOf('_');
      const domain = underscore > 0 ? table.name.slice(0, underscore) : 'core';
      const list = groups.get(domain) ?? [];
      list.push(table);
      groups.set(domain, list);
    });

  groups.forEach((list, key) => {
    groups.set(
      key,
      list.sort((a, b) => a.name.localeCompare(b.name)),
    );
  });

  return groups;
}

/** 도메인이 2개 이상일 때만 상세 탭 후보를 반환합니다. */
export function listDomainDiagramTabs(
  groups: Map<string, ParsedTable[]>,
): Array<{ id: string; title: string; tableNames: Set<string> }> {
  const entries = [...groups.entries()].filter(([, tables]) => tables.length > 0);
  if (entries.length <= 1) return [];

  return entries.map(([domain, tables]) => ({
    id: domain,
    title: domainLabel(domain),
    tableNames: new Set(tables.map((table) => table.name)),
  }));
}

function renderPhysicalTableFootnote(
  registry: ErdRenderContext['parsed']['registry'],
): string[] {
  const excludedCtes = [...registry.cteNames].sort();
  if (!excludedCtes.length) return [];

  return [
    '',
    `> **집계 기준**: DDL(\`CREATE TABLE\`) 또는 DML(\`INSERT\`/\`DELETE\`/\`UPDATE\`) 증거가 있는 **물리 테이블**만 포함합니다.`,
    `> 제외된 CTE·별칭 (${excludedCtes.length}): ${excludedCtes.map((name) => `\`${name}\``).join(', ')}`,
  ];
}

const MERMAID_ER_TYPE_WORDS = new Set([
  'string',
  'int',
  'enum',
  'float',
  'double',
  'bool',
  'boolean',
  'date',
  'datetime',
  'bigint',
  'decimal',
]);

const MERMAID_ER_FIELD_RESERVED = new Set(['source', 'end', 'type']);

function normalizeMermaidColumnName(columnName: string): string {
  return columnName
    .trim()
    .toLowerCase()
    .replace(/^["']|["']$/g, '');
}

/** Mermaid erDiagram 예약어·따옴표 컬럼명 회피 */
function mermaidSafeFieldName(columnName: string): string {
  const bare = normalizeMermaidColumnName(columnName).replace(/[^\w]/g, '_');
  if (!bare) return 'field_unknown';
  if (
    MERMAID_ER_TYPE_WORDS.has(bare) ||
    MERMAID_ER_FIELD_RESERVED.has(bare)
  ) {
    return `${bare}_field`;
  }
  return bare;
}

function relationsForTables(
  relations: TableRelation[],
  tableNames: Set<string>,
): TableRelation[] {
  return filterFkRelations(uniqueRelations(relations)).filter(
    (relation) =>
      tableNames.has(relation.fromTable) && tableNames.has(relation.toTable),
  );
}

function mermaidColumnLine(
  table: ParsedTable,
  columnName: string,
  models: JavaModel[],
): string {
  const meta = columnMeta(table, columnName, models);
  const bareName = normalizeMermaidColumnName(columnName);
  const fieldName = mermaidSafeFieldName(columnName);
  const badges = [...meta.badges];
  if (fieldName !== bareName && bareName) {
    badges.unshift(`col:${bareName}`);
  }
  const suffix = badges.length ? ` "${badges.join(',')}"` : '';
  return `        ${meta.type} ${fieldName}${suffix}`;
}

export type MermaidErdMode = 'full' | 'overview' | 'minimal';

export function renderMermaidErd(
  tables: Map<string, ParsedTable>,
  relations: TableRelation[],
  models: JavaModel[] = [],
  tableFilter?: Set<string>,
  mode: MermaidErdMode = 'full',
): string {
  const scopedTables = tableFilter
    ? [...tables.values()].filter((table) => tableFilter.has(table.name))
    : [...tables.values()];

  const scopedNames = new Set(scopedTables.map((table) => table.name));
  const scopedRelations = relationsForTables(relations, scopedNames);
  const lines = ['erDiagram'];

  scopedRelations.forEach((relation) => {
    lines.push(
      `    ${relation.toTable} ||--o{ ${relation.fromTable} : "${relation.fromColumn}"`,
    );
  });

  scopedTables
    .sort((a, b) => a.name.localeCompare(b.name))
    .forEach((table) => {
      if (mode === 'minimal') {
        return;
      }

      lines.push(`    ${table.name} {`);

      if (mode === 'overview') {
        const keyColumns = dedupeColumnNames([...table.columns.keys()])
          .filter((columnName) => {
            const col = table.columns.get(columnName);
            return (
              col?.isPrimaryKey ||
              col?.inferredFk ||
              columnName === 'id' ||
              columnName.endsWith('_id')
            );
          })
          .slice(0, 8);

        if (!keyColumns.length) {
          lines.push('        string _');
        } else {
          keyColumns.forEach((columnName) => {
            lines.push(mermaidColumnLine(table, columnName, models));
          });
        }
      } else {
        const columnNames = dedupeColumnNames([...table.columns.keys()]);
        if (!columnNames.length) {
          lines.push('        string _inferred');
        } else {
          columnNames.forEach((columnName) => {
            lines.push(mermaidColumnLine(table, columnName, models));
          });
        }
      }

      lines.push('    }');
    });

  if (mode === 'minimal') {
    scopedTables
      .sort((a, b) => a.name.localeCompare(b.name))
      .forEach((table) => {
        lines.push(`    ${table.name} {`);
        lines.push('        string _');
        lines.push('    }');
      });
  }

  return `${lines.join('\n')}\n`;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderStaticErdOverviewHtml(
  tables: Map<string, ParsedTable>,
  relations: TableRelation[],
): string {
  const tableList = [...tables.values()].sort((a, b) =>
    a.name.localeCompare(b.name),
  );
  const relationList = filterFkRelations(uniqueRelations(relations));

  const tableChips = tableList
    .map(
      (table) =>
        `<span class="erd-static-chip" title="${escapeHtml([...table.mapperFiles].map((file) => path.basename(file)).join(', '))}">${escapeHtml(table.name)}</span>`,
    )
    .join('');

  const relationItems =
    relationList.length > 0
      ? relationList
          .map(
            (relation) =>
              `<li><code>${escapeHtml(relation.fromTable)}</code>.<code>${escapeHtml(relation.fromColumn)}</code> → <code>${escapeHtml(relation.toTable)}</code>.<code>${escapeHtml(relation.toColumn)}</code></li>`,
          )
          .join('')
      : '<li class="muted">mapper JOIN 에서 추출된 FK 관계가 없습니다.</li>';

  return `<div class="erd-static-overview">
    <p class="erd-static-note">Mermaid 렌더 대체 · mapper 물리 테이블 <strong>${tableList.length}</strong>개 · FK 관계 <strong>${relationList.length}</strong>개</p>
    <div class="erd-static-tables">${tableChips}</div>
    <ul class="erd-static-relations">${relationItems}</ul>
  </div>`;
}

function renderTableColumnsMarkdown(
  table: ParsedTable,
  models: JavaModel[],
): string[] {
  const columnNames = dedupeColumnNames([...table.columns.keys()]);
  if (!columnNames.length) {
    return ['_컬럼 정보 없음 (JOIN/SELECT 에서 추출되지 않음)_', ''];
  }

  const lines = [
    '| 컬럼 | 타입 | 설명 | 비고 |',
    '| --- | --- | --- | --- |',
  ];

  columnNames.forEach((columnName) => {
    const meta = columnMeta(table, columnName, models);
    const sqlColumn = table.columns.get(columnName);
    const model = modelByTable(models).get(table.name);
    const field = model?.fields.find((item) => item.name === columnName);
    const displayType =
      sqlColumn?.pgType ??
      (field ? simplifyJavaType(field.javaType) : meta.type);
    const notes = [
      ...meta.badges,
      sqlColumn?.inferredFk ? `→ ${sqlColumn.inferredFk}` : '',
    ]
      .filter(Boolean)
      .join(', ');

    lines.push(
      `| ${columnName} | ${displayType} | ${field?.description ?? '-'} | ${notes || '-'} |`,
    );
  });

  lines.push('');
  return lines;
}

export function renderErdMarkdown(ctx: ErdRenderContext): string {
  const { parsed, models, projectName = 'Project', schemaSourceLabel } = ctx;
  const generatedAt = new Date().toISOString();
  const relations = filterFkRelations(uniqueRelations(parsed.relations));
  const groups = groupTablesByDomain(parsed.tables);
  const isDbSchema =
    schemaSourceLabel?.startsWith('MariaDB') ||
    schemaSourceLabel?.startsWith('MySQL') ||
    schemaSourceLabel?.startsWith('PostgreSQL');

  const lines = [
    `# ${projectName} ERD (물리 테이블)`,
    '',
    `> 생성 시각: ${generatedAt}`,
    '',
    isDbSchema
      ? `> 스키마 출처: ${schemaSourceLabel} — information_schema 실제 테이블·FK 기준입니다.`
      : 'DDL·DML 증거가 있는 **물리 테이블**과 MyBatis mapper JOIN 관계를 분석한 문서입니다.',
    isDbSchema
      ? ''
      : 'CTE(`WITH` 절)·서브쿼리 별칭·SELECT 전용 레거시 참조는 제외합니다.',
    '시각적 다이어그램은 **`erd.html`** 을 브라우저에서 여세요.',
    ...(isDbSchema ? [] : renderPhysicalTableFootnote(parsed.registry)),
    '',
    ...(schemaSourceLabel
      ? [`- **스키마 출처**: ${schemaSourceLabel}`]
      : []),
    `- **물리 테이블 수**: ${parsed.tables.size}`,
    `- **FK 관계 수**: ${relations.length}`,
    `- **mapper 파일**: ${parsed.mapperFiles.length}`,
    '',
    '## 전체 ERD',
    '',
    '> 전체 물리 테이블·컬럼·FK 관계. 도메인별 축소 보기는 `erd.html` 탭을 참고하세요.',
    '',
    '```mermaid',
    renderMermaidErd(
      parsed.tables,
      parsed.relations,
      models,
      undefined,
      'full',
    ).trimEnd(),
    '```',
    '',
  ];

  listDomainDiagramTabs(groups).forEach(({ title, tableNames }) => {
      lines.push(`## ${title} 영역 (상세)`, '');
      lines.push('```mermaid');
      lines.push(
        renderMermaidErd(parsed.tables, parsed.relations, models, tableNames).trimEnd(),
      );
      lines.push('```', '');
    });

  lines.push('## 관계 목록', '');
  lines.push('| From | Column | To | To Column | 출처 |');
  lines.push('| --- | --- | --- | --- | --- |');
  relations.forEach((relation) => {
    lines.push(
      `| ${relation.fromTable} | ${relation.fromColumn} | ${relation.toTable} | ${relation.toColumn} | ${relation.source} |`,
    );
  });

  lines.push('', '## 테이블 상세', '');

  [...parsed.tables.values()]
    .sort((a, b) => a.name.localeCompare(b.name))
    .forEach((table) => {
      lines.push(`### ${table.name}`, '');
      lines.push(
        `- mapper: ${[...table.mapperFiles].map((file) => path.basename(file)).join(', ')}`,
      );
      lines.push('');
      lines.push(...renderTableColumnsMarkdown(table, models));
    });

  return `${lines.join('\n')}\n`;
}

export function renderErdHtml(ctx: ErdRenderContext): string {
  const { parsed, models, projectName = 'Project', schemaSourceLabel } = ctx;
  const generatedAt = formatGeneratedDate();
  const relations = filterFkRelations(uniqueRelations(parsed.relations));
  const groups = groupTablesByDomain(parsed.tables);
  const isDbSchema =
    schemaSourceLabel?.startsWith('MariaDB') ||
    schemaSourceLabel?.startsWith('MySQL') ||
    schemaSourceLabel?.startsWith('PostgreSQL');
  const sourceNote = isDbSchema
    ? `${schemaSourceLabel} — information_schema 실제 테이블·FK 기준 문서입니다.`
    : 'DDL·DML 증거가 있는 물리 테이블과 MyBatis JOIN 관계를 분석한 문서입니다. CTE·별칭은 제외됩니다.';

  const diagrams: Array<{
    id: string;
    title: string;
    mermaid: string;
    fallbackMermaid?: string;
    staticFallback?: string;
  }> = [
    {
      id: 'all',
      title: '전체',
      mermaid: renderMermaidErd(
        parsed.tables,
        parsed.relations,
        models,
        undefined,
        'full',
      ),
      fallbackMermaid: renderMermaidErd(
        parsed.tables,
        parsed.relations,
        models,
        undefined,
        'minimal',
      ),
      staticFallback: renderStaticErdOverviewHtml(parsed.tables, parsed.relations),
    },
  ];

  listDomainDiagramTabs(groups).forEach(({ id, title, tableNames }) => {
    diagrams.push({
      id,
      title,
      mermaid: renderMermaidErd(
        parsed.tables,
        parsed.relations,
        models,
        tableNames,
        'full',
      ),
    });
  });

  const diagramJson = JSON.stringify(diagrams)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026');

  const relationRows = relations
    .map(
      (relation) =>
        `<tr><td>${escapeHtml(relation.fromTable)}</td><td>${escapeHtml(relation.fromColumn)}</td><td>${escapeHtml(relation.toTable)}</td><td>${escapeHtml(relation.toColumn)}</td><td>${escapeHtml(relation.source)}</td></tr>`,
    )
    .join('');

  const tableCards = [...parsed.tables.values()]
    .sort((a, b) => a.name.localeCompare(b.name))
    .map((table) => {
      const columns = [...table.columns.keys()].sort();
      const columnRows = columns.length
        ? columns
            .map((columnName) => {
              const meta = columnMeta(table, columnName, models);
              const model = modelByTable(models).get(table.name);
              const field = model?.fields.find((item) => item.name === columnName);
              const badges = meta.badges
                .map((badge) => `<span class="badge">${badge}</span>`)
                .join('');
              return `<tr><td><code>${escapeHtml(columnName)}</code>${badges}</td><td>${escapeHtml(meta.type)}</td><td>${escapeHtml(field?.description ?? '-')}</td></tr>`;
            })
            .join('')
        : '<tr><td colspan="3">컬럼 정보 없음</td></tr>';

      return `<article class="table-card" data-name="${escapeHtml(table.name)}">
        <h3>${escapeHtml(table.name)}</h3>
        <p class="meta">mapper: ${escapeHtml([...table.mapperFiles].map((file) => path.basename(file)).join(', '))}</p>
        <table><thead><tr><th>컬럼</th><th>타입</th><th>설명</th></tr></thead><tbody>${columnRows}</tbody></table>
      </article>`;
    })
    .join('');

  const tabButtons = diagrams
    .map(
      (diagram, index) =>
        `<button type="button" class="tab${index === 0 ? ' active' : ''}" data-target="${diagram.id}">${escapeHtml(diagram.title)}</button>`,
    )
    .join('');

  return `<!DOCTYPE html>
<html lang="ko">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${escapeHtml(projectName)} ERD</title>
    <style>
      :root {
        color-scheme: light;
        --bg: #f4f6f8;
        --card: #ffffff;
        --text: #1f2937;
        --muted: #6b7280;
        --line: #d1d5db;
        --accent: #2563eb;
      }
      * { box-sizing: border-box; }
      body {
        margin: 0;
        font-family: "Pretendard", "Segoe UI", sans-serif;
        background: var(--bg);
        color: var(--text);
      }
      header, main { max-width: 1400px; margin: 0 auto; padding: 24px; }
      header h1 { margin: 0 0 8px; font-size: 28px; }
      header p { margin: 4px 0; color: var(--muted); }
      .stats { display: flex; gap: 12px; flex-wrap: wrap; margin-top: 16px; }
      .stat {
        background: var(--card);
        border: 1px solid var(--line);
        border-radius: 10px;
        padding: 12px 16px;
        min-width: 120px;
      }
      .stat strong { display: block; font-size: 20px; }
      .panel {
        background: var(--card);
        border: 1px solid var(--line);
        border-radius: 12px;
        padding: 16px;
        margin-bottom: 20px;
      }
      .tabs { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 12px; }
      .tab {
        border: 1px solid var(--line);
        background: #fff;
        border-radius: 999px;
        padding: 8px 14px;
        cursor: pointer;
      }
      .tab.active {
        background: var(--accent);
        border-color: var(--accent);
        color: #fff;
      }
      .diagram-intro {
        margin: 0 0 12px;
        color: var(--muted);
        font-size: 14px;
      }
      .diagram-viewport {
        position: relative;
        overflow: hidden;
        border: 1px dashed var(--line);
        border-radius: 10px;
        min-height: 480px;
        height: min(70vh, 640px);
        background:
          linear-gradient(#fff 24px, transparent 24px) 0 0 / 24px 24px,
          linear-gradient(90deg, #fff 24px, #f8fafc 24px) 0 0 / 24px 24px;
        cursor: grab;
        touch-action: none;
        user-select: none;
      }
      .diagram-viewport.is-dragging { cursor: grabbing; }
      .diagram-canvas {
        width: 100%;
        height: 100%;
        padding: 0;
      }
      .diagram-canvas .mermaid {
        width: 100%;
        height: 100%;
        display: block;
      }
      .diagram-canvas svg {
        display: block;
        width: 100%;
        height: 100%;
        max-width: none;
      }
      .diagram-viewport.is-static {
        cursor: default;
        overflow: auto;
        touch-action: auto;
      }
      .diagram-viewport.is-static .diagram-canvas {
        height: auto;
        min-height: 100%;
      }
      .erd-static-overview {
        padding: 20px 24px 28px;
      }
      .erd-static-note {
        margin: 0 0 16px;
        color: var(--muted);
        font-size: 14px;
      }
      .erd-static-tables {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        margin-bottom: 20px;
      }
      .erd-static-chip {
        display: inline-block;
        padding: 6px 10px;
        border-radius: 8px;
        border: 1px solid var(--line);
        background: #fff;
        font-family: Consolas, monospace;
        font-size: 13px;
      }
      .erd-static-relations {
        margin: 0;
        padding-left: 20px;
        font-size: 14px;
        line-height: 1.7;
      }
      .erd-static-relations .muted {
        color: var(--muted);
        list-style: none;
        margin-left: -20px;
      }
      .diagram-zoom-toolbar {
        position: absolute;
        left: 12px;
        top: 12px;
        z-index: 3;
        display: flex;
        gap: 6px;
      }
      .diagram-zoom-toolbar button {
        min-width: 36px;
        height: 36px;
        padding: 0 10px;
        border: 1px solid var(--line);
        border-radius: 8px;
        background: rgba(255, 255, 255, 0.95);
        font-size: 16px;
        line-height: 1;
        cursor: pointer;
      }
      .diagram-zoom-toolbar button:hover {
        background: #eff6ff;
        border-color: var(--accent);
        color: var(--accent);
      }
      .diagram-viewport.is-static .diagram-zoom-toolbar {
        display: none;
      }
      .diagram-hint {
        position: absolute;
        right: 12px;
        bottom: 12px;
        z-index: 2;
        font-size: 12px;
        color: var(--muted);
        background: rgba(255, 255, 255, 0.92);
        padding: 6px 10px;
        border-radius: 8px;
        border: 1px solid var(--line);
        pointer-events: none;
      }
      .search {
        width: 100%;
        max-width: 360px;
        padding: 10px 12px;
        border: 1px solid var(--line);
        border-radius: 8px;
        margin-bottom: 16px;
      }
      .table-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
        gap: 16px;
      }
      .table-card {
        border: 1px solid var(--line);
        border-radius: 10px;
        padding: 14px;
        background: #fff;
      }
      .table-card h3 { margin: 0 0 8px; }
      .table-card .meta { color: var(--muted); font-size: 13px; margin: 0 0 10px; }
      table { width: 100%; border-collapse: collapse; font-size: 14px; }
      th, td { border-bottom: 1px solid var(--line); padding: 8px; text-align: left; vertical-align: top; }
      th { background: #f9fafb; }
      code { font-family: Consolas, monospace; font-size: 13px; }
      .badge {
        display: inline-block;
        margin-left: 6px;
        padding: 1px 6px;
        border-radius: 999px;
        background: #eff6ff;
        color: #1d4ed8;
        font-size: 11px;
      }
      .hidden { display: none !important; }
      .portal-back {
        display: inline-flex;
        align-items: center;
        margin-bottom: 14px;
        padding: 8px 12px;
        border-radius: 8px;
        background: #fff;
        color: var(--text);
        text-decoration: none;
        font-size: 13px;
        border: 1px solid var(--line);
      }
      .portal-back:hover {
        background: #eff6ff;
        border-color: #2563eb;
        color: #2563eb;
      }
    </style>
  </head>
  <body>
    <header>
      ${renderPortalBackNav('light')}
      <h1>${escapeHtml(projectName)} ERD</h1>
      <p>생성일: ${escapeHtml(generatedAt)}</p>
      <p>${escapeHtml(sourceNote)}</p>
      <div class="stats">
        <div class="stat"><span>물리 테이블</span><strong>${parsed.tables.size}</strong></div>
        <div class="stat"><span>FK 관계</span><strong>${relations.length}</strong></div>
        <div class="stat"><span>mapper</span><strong>${parsed.mapperFiles.length}</strong></div>
      </div>
    </header>
    <main>
      <section class="panel">
        <h2>ERD 다이어그램</h2>
        <p class="diagram-intro">전체 탭은 모든 물리 테이블·컬럼·FK 관계입니다. 도메인 탭은 접두사별 축소 보기입니다.</p>
        <div class="tabs">${tabButtons}</div>
        <div id="diagram" class="diagram-viewport">
          <div class="diagram-canvas"></div>
          <div class="diagram-zoom-toolbar">
            <button type="button" id="diagram-zoom-out" title="축소" aria-label="축소">−</button>
            <button type="button" id="diagram-zoom-in" title="확대" aria-label="확대">+</button>
            <button type="button" id="diagram-zoom-reset" title="전체 보기" aria-label="전체 보기">맞춤</button>
          </div>
          <div class="diagram-hint">드래그: 이동 · 휠/+−: 확대/축소 · SVG viewBox</div>
        </div>
      </section>

      <section class="panel">
        <h2>관계 목록</h2>
        <table>
          <thead><tr><th>From</th><th>Column</th><th>To</th><th>To Column</th><th>출처</th></tr></thead>
          <tbody>${relationRows}</tbody>
        </table>
      </section>

      <section class="panel">
        <h2>테이블 상세</h2>
        <input id="table-search" class="search" type="search" placeholder="테이블명 검색..." />
        <div class="table-grid" id="table-grid">${tableCards}</div>
      </section>
    </main>

    <script id="erd-diagrams" type="application/json">${diagramJson}</script>
    <script src="https://cdn.jsdelivr.net/npm/mermaid@11/dist/mermaid.min.js"></script>
    <script>
      const diagrams = JSON.parse(document.getElementById('erd-diagrams').textContent);
      const diagramViewport = document.getElementById('diagram');
      const diagramCanvas = diagramViewport.querySelector('.diagram-canvas');
      const diagramHint = diagramViewport.querySelector('.diagram-hint');
      const tabs = [...document.querySelectorAll('.tab')];
      let renderSeed = 0;

      mermaid.initialize({
        startOnLoad: false,
        theme: 'default',
        er: { useMaxWidth: false },
      });

      function setupSvgPanZoom(viewport, hintEl) {
        let svg = null;
        let base = null;
        let current = null;
        let isDragging = false;
        let lastClientX = 0;
        let lastClientY = 0;
        const MIN_ZOOM = 0.2;
        const MAX_ZOOM = 12;
        const ZOOM_SENSITIVITY = 0.0014;
        const BUTTON_ZOOM_FACTOR = 1.35;

        function readViewBox(svgEl) {
          const vb = svgEl.viewBox.baseVal;
          if (vb.width > 0 && vb.height > 0) {
            return { x: vb.x, y: vb.y, w: vb.width, h: vb.height };
          }
          const bbox = svgEl.getBBox();
          const pad = 24;
          return {
            x: bbox.x - pad,
            y: bbox.y - pad,
            w: bbox.width + pad * 2,
            h: bbox.height + pad * 2,
          };
        }

        function applyViewBox(state) {
          if (!svg) return;
          svg.setAttribute(
            'viewBox',
            state.x + ' ' + state.y + ' ' + state.w + ' ' + state.h,
          );
        }

        function zoomPercent() {
          if (!base || !current) return 100;
          return Math.round((base.w / current.w) * 100);
        }

        function updateHint() {
          if (!hintEl) return;
          hintEl.textContent =
            '드래그: 이동 · 휠/+−: 확대/축소 (' +
            zoomPercent() +
            '% · 최대 ' +
            MAX_ZOOM * 100 +
            '%) · 탭 전환 시 초기화';
        }

        function applyZoomAt(factor, sx, sy) {
          if (!svg || !current || !base) return;

          const aspect = current.h / current.w;
          let newW = current.w / factor;
          let newH = newW * aspect;
          let zoomLevel = base.w / newW;

          if (zoomLevel > MAX_ZOOM) {
            newW = base.w / MAX_ZOOM;
            newH = newW * aspect;
          } else if (zoomLevel < MIN_ZOOM) {
            newW = base.w / MIN_ZOOM;
            newH = newW * aspect;
          }

          const newX = current.x + sx * current.w - sx * newW;
          const newY = current.y + sy * current.h - sy * newH;

          current = { x: newX, y: newY, w: newW, h: newH };
          applyViewBox(current);
          updateHint();
        }

        function zoomAtViewportCenter(factor) {
          applyZoomAt(factor, 0.5, 0.5);
        }

        function resetView() {
          isDragging = false;
          viewport.classList.remove('is-dragging');
          if (base) {
            current = { x: base.x, y: base.y, w: base.w, h: base.h };
            applyViewBox(current);
          }
          updateHint();
        }

        function bindSvg(svgEl) {
          svg = svgEl;
          svg.setAttribute('preserveAspectRatio', 'xMidYMid meet');
          svg.setAttribute('width', '100%');
          svg.setAttribute('height', '100%');
          svg.style.maxWidth = 'none';
          base = readViewBox(svg);
          current = { x: base.x, y: base.y, w: base.w, h: base.h };
          applyViewBox(current);
          updateHint();
        }

        viewport.addEventListener(
          'wheel',
          (event) => {
            if (!svg || !current || !base) return;
            event.preventDefault();

            const rect = svg.getBoundingClientRect();
            if (!rect.width || !rect.height) return;

            const sx = (event.clientX - rect.left) / rect.width;
            const sy = (event.clientY - rect.top) / rect.height;
            const factor = Math.exp(-event.deltaY * ZOOM_SENSITIVITY);
            applyZoomAt(factor, sx, sy);
          },
          { passive: false },
        );

        viewport.onpointerdown = (event) => {
          if (!svg || !current || event.button !== 0) return;
          isDragging = true;
          viewport.classList.add('is-dragging');
          lastClientX = event.clientX;
          lastClientY = event.clientY;
          viewport.setPointerCapture(event.pointerId);
          event.preventDefault();
        };

        viewport.onpointermove = (event) => {
          if (!isDragging || !svg || !current) return;
          const rect = svg.getBoundingClientRect();
          if (!rect.width || !rect.height) return;

          const dx = (event.clientX - lastClientX) * (current.w / rect.width);
          const dy = (event.clientY - lastClientY) * (current.h / rect.height);
          lastClientX = event.clientX;
          lastClientY = event.clientY;

          current = {
            x: current.x - dx,
            y: current.y - dy,
            w: current.w,
            h: current.h,
          };
          applyViewBox(current);
          event.preventDefault();
        };

        const endDrag = (event) => {
          if (!isDragging) return;
          isDragging = false;
          viewport.classList.remove('is-dragging');
          if (viewport.hasPointerCapture(event.pointerId)) {
            viewport.releasePointerCapture(event.pointerId);
          }
        };

        viewport.onpointerup = endDrag;
        viewport.onpointercancel = endDrag;
        viewport.onlostpointercapture = () => {
          isDragging = false;
          viewport.classList.remove('is-dragging');
        };

        updateHint();
        return {
          resetView,
          bindSvg,
          zoomIn: () => zoomAtViewportCenter(BUTTON_ZOOM_FACTOR),
          zoomOut: () => zoomAtViewportCenter(1 / BUTTON_ZOOM_FACTOR),
        };
      }

      const viewportControl = setupSvgPanZoom(diagramViewport, diagramHint);

      document.getElementById('diagram-zoom-in')?.addEventListener('click', () => {
        viewportControl.zoomIn();
      });
      document.getElementById('diagram-zoom-out')?.addEventListener('click', () => {
        viewportControl.zoomOut();
      });
      document.getElementById('diagram-zoom-reset')?.addEventListener('click', () => {
        viewportControl.resetView();
      });

      function showStaticFallback(html) {
        diagramViewport.classList.add('is-static');
        diagramCanvas.innerHTML = html;
        if (diagramHint) {
          diagramHint.textContent = '정적 요약 보기 · 아래 관계 목록·테이블 상세 참고';
        }
      }

      async function tryRenderMermaid(mermaidText) {
        diagramViewport.classList.remove('is-static');
        diagramCanvas.innerHTML = '<pre class="mermaid"></pre>';
        const node = diagramCanvas.querySelector('.mermaid');
        node.textContent = mermaidText.trim();
        await mermaid.run({ nodes: [node] });
        return diagramCanvas.querySelector('svg');
      }

      async function renderDiagram(id) {
        const target = diagrams.find((item) => item.id === id) ?? diagrams[0];
        renderSeed += 1;
        const current = renderSeed;
        viewportControl.resetView();

        const attempts = [target.mermaid];
        if (target.fallbackMermaid) {
          attempts.push(target.fallbackMermaid);
        }

        for (const mermaidText of attempts) {
          try {
            const svg = await tryRenderMermaid(mermaidText);
            if (current !== renderSeed) return;
            if (svg) {
              viewportControl.bindSvg(svg);
              return;
            }
          } catch (error) {
            console.warn('Mermaid render attempt failed', error);
          }
        }

        if (current !== renderSeed) return;

        if (target.staticFallback) {
          showStaticFallback(target.staticFallback);
          return;
        }

        diagramViewport.classList.remove('is-static');
        diagramCanvas.innerHTML =
          '<p style="padding:16px;">다이어그램 렌더링 실패. erd.mmd 또는 아래 관계 목록을 참고하세요.</p>';
      }

      tabs.forEach((tab) => {
        tab.addEventListener('click', () => {
          tabs.forEach((item) => item.classList.remove('active'));
          tab.classList.add('active');
          renderDiagram(tab.dataset.target);
        });
      });

      renderDiagram('all');

      const search = document.getElementById('table-search');
      const cards = [...document.querySelectorAll('.table-card')];
      search?.addEventListener('input', () => {
        const keyword = search.value.trim().toLowerCase();
        cards.forEach((card) => {
          const name = card.dataset.name?.toLowerCase() ?? '';
          card.classList.toggle('hidden', keyword.length > 0 && !name.includes(keyword));
        });
      });
    </script>
  </body>
</html>
`;
}

export function buildErdContext(
  parsed: MybatisParseResult,
  modelDir?: string,
  projectName?: string,
  schemaSourceLabel?: string,
): ErdRenderContext {
  let models: JavaModel[] = [];

  if (modelDir) {
    models = parseJavaModels(modelDir);
  }

  return { parsed, models, projectName, schemaSourceLabel };
}
