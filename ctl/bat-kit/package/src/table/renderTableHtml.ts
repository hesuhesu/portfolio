import path from 'path';

import type { JavaModel } from '../parsers/javaModelParser.js';
import type { MybatisParseResult } from '../parsers/mybatisParser.js';
import { tableNameToModelName } from '../parsers/mybatisParser.js';
import {
  escapeHtml,
  formatGeneratedDate,
  renderPortalBackNav,
  wrapHtmlDocument,
} from '../shared/htmlUtils.js';

function formatColumnType(
  sqlType: string | undefined,
  javaType: string | undefined,
): string {
  if (sqlType && javaType && sqlType !== javaType) {
    return `${sqlType} (${javaType})`;
  }
  return sqlType ?? javaType ?? '-';
}

export function renderTableHtml(
  projectName: string,
  parsed: MybatisParseResult,
  models: JavaModel[],
  schemaSourceLabel?: string,
): string {
  const generatedAt = formatGeneratedDate();
  const modelByTable = new Map(models.map((model) => [model.tableName, model]));
  const tableNames = [...parsed.tables.keys()].sort();
  const sourceNote =
    schemaSourceLabel?.startsWith('MariaDB') ||
    schemaSourceLabel?.startsWith('MySQL') ||
    schemaSourceLabel?.startsWith('PostgreSQL')
      ? `${schemaSourceLabel} — information_schema 실제 컬럼 타입 기준`
      : 'MyBatis mapper + Java Model 병합';

  const navItems = tableNames
    .map(
      (tableName) =>
        `<button type="button" class="nav-item" data-table="${escapeHtml(tableName)}">${escapeHtml(tableName)}</button>`,
    )
    .join('');

  const sections = [...parsed.tables.values()]
    .sort((a, b) => a.name.localeCompare(b.name))
    .map((table) => {
      const model =
        modelByTable.get(table.name) ??
        modelByTable.get(tableNameToModelName(table.name).toLowerCase());

      const modelFieldMap = new Map(
        (model?.fields ?? []).map((field) => [field.name, field]),
      );
      const columnNames = new Set([
        ...table.columns.keys(),
        ...modelFieldMap.keys(),
      ]);

      const rows = [...columnNames]
        .sort()
        .map((columnName) => {
          const sqlColumn = table.columns.get(columnName);
          const modelField = modelFieldMap.get(columnName);
          const source = `${sqlColumn ? 'SQL' : ''}${sqlColumn && modelField ? '+' : ''}${modelField ? 'Model' : ''}`;
          return `<tr>
            <td><code>${escapeHtml(columnName)}</code></td>
            <td>${escapeHtml(formatColumnType(sqlColumn?.pgType, modelField?.javaType))}</td>
            <td>${escapeHtml(modelField?.description ?? '-')}</td>
            <td>${escapeHtml(sqlColumn?.inferredFk ?? '-')}</td>
            <td>${sqlColumn?.isPrimaryKey ? 'Y' : '-'}</td>
            <td>${escapeHtml(source || '-')}</td>
          </tr>`;
        })
        .join('');

      return `<section class="section-card table-section" data-table="${escapeHtml(table.name)}">
        <h2>${escapeHtml(table.name)}</h2>
        <p class="muted">
          ${model ? `Model: <code>${escapeHtml(model.className)}</code> · ` : ''}
          mapper: ${escapeHtml([...table.mapperFiles].map((file) => path.basename(file)).join(', ') || '-')}
        </p>
        <table>
          <thead><tr><th>컬럼</th><th>타입</th><th>설명</th><th>FK</th><th>PK</th><th>출처</th></tr></thead>
          <tbody>${rows}</tbody>
        </table>
      </section>`;
    })
    .join('');

  const body = `<div class="layout">
    <aside class="sidebar">
      ${renderPortalBackNav()}
      <h1>${escapeHtml(projectName)}</h1>
      <div class="meta">
        <div>테이블 정의서</div>
        <div>생성일: ${escapeHtml(generatedAt)}</div>
        <div>${escapeHtml(sourceNote)}</div>
        <div>${parsed.tables.size} physical tables · ${models.filter((model) => parsed.tables.has(model.tableName)).length} linked models</div>
      </div>
      <input id="search" class="search" type="search" placeholder="테이블/컬럼 검색..." />
      <nav id="nav">${navItems}</nav>
    </aside>
    <main class="content">${sections}</main>
  </div>
  <script>
    const nav = document.getElementById('nav');
    const sections = [...document.querySelectorAll('.table-section')];
    const search = document.getElementById('search');

    function showTable(tableName) {
      sections.forEach((section) => {
        section.classList.toggle('hidden', section.dataset.table !== tableName);
      });
      nav?.querySelectorAll('.nav-item').forEach((item) => {
        item.classList.toggle('active', item.dataset.table === tableName);
      });
    }

    nav?.addEventListener('click', (event) => {
      const button = event.target.closest('.nav-item');
      if (!button) return;
      showTable(button.dataset.table);
    });

    if (nav?.querySelector('.nav-item')) {
      showTable(nav.querySelector('.nav-item').dataset.table);
    }

    search?.addEventListener('input', () => {
      const keyword = search.value.trim().toLowerCase();
      if (!keyword) {
        const active = nav?.querySelector('.nav-item.active')?.dataset.table;
        if (active) showTable(active);
        return;
      }
      sections.forEach((section) => {
        const text = section.textContent?.toLowerCase() ?? '';
        section.classList.toggle('hidden', !text.includes(keyword));
      });
    });
  </script>`;

  return wrapHtmlDocument(
    `${projectName} 테이블 정의서`,
    body,
    '.table-section.hidden { display: none; }',
  );
}
