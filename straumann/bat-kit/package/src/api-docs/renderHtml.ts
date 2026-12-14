import type { OpenAPIV3 } from 'openapi-types';

import { formatGeneratedDate, renderPortalBackNav } from '../shared/htmlUtils.js';
import {
  collectOperations,
  expandSchemaFields,
  getPrimaryResponseSchema,
  getRequestSchema,
  groupOperationsByTag,
  type ApiOperation,
} from './schemaRenderer.js';

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function methodClass(method: string): string {
  return `method-${method.toLowerCase()}`;
}

function renderParameterRows(parameters: OpenAPIV3.ParameterObject[]): string {
  if (!parameters.length) {
    return '<tr><td colspan="5">없음</td></tr>';
  }

  return parameters
    .map((param) => {
      const schema = param.schema as OpenAPIV3.SchemaObject | undefined;
      const type = [schema?.type, schema?.format].filter(Boolean).join(' ') || '-';
      return `<tr>
        <td><code>${escapeHtml(param.name)}</code></td>
        <td>${escapeHtml(param.in)}</td>
        <td>${escapeHtml(type)}</td>
        <td>${param.required ? 'Y' : 'N'}</td>
        <td>${escapeHtml(param.description ?? '')}</td>
      </tr>`;
    })
    .join('');
}

function renderSchemaTable(
  spec: OpenAPIV3.Document,
  title: string,
  schema: ReturnType<typeof getRequestSchema>,
): string {
  if (!schema) return '';

  const fields = expandSchemaFields(spec, schema);
  if (!fields.length) return '';

  const rows = fields
    .map(
      (field) => `<tr>
        <td><code>${escapeHtml(field.name)}</code></td>
        <td>${escapeHtml(field.type)}</td>
        <td>${field.required ? 'Y' : 'N'}</td>
        <td>${escapeHtml(field.description)}</td>
      </tr>`,
    )
    .join('');

  return `<section class="schema-block">
    <h4>${escapeHtml(title)}</h4>
    <table>
      <thead><tr><th>필드</th><th>타입</th><th>필수</th><th>설명</th></tr></thead>
      <tbody>${rows}</tbody>
    </table>
  </section>`;
}

function renderOperation(spec: OpenAPIV3.Document, op: ApiOperation): string {
  const requestSchema = getRequestSchema(spec, op.requestBody);
  const response = getPrimaryResponseSchema(spec, op.responses);
  const opId = `${op.method}-${op.path}`.replace(/[^a-zA-Z0-9_-]/g, '_');

  return `<details class="operation" data-tag="${escapeHtml(op.tag)}" id="${escapeHtml(opId)}">
    <summary>
      <span class="method ${methodClass(op.method)}">${escapeHtml(op.method)}</span>
      <code class="path">${escapeHtml(op.path)}</code>
      <span class="summary">${escapeHtml(op.summary || '-')}</span>
      ${op.deprecated ? '<span class="badge deprecated">deprecated</span>' : ''}
    </summary>
    <div class="operation-body">
      ${op.description && op.description !== op.summary ? `<p class="desc">${escapeHtml(op.description)}</p>` : ''}
      ${op.operationId ? `<p class="meta">operationId: <code>${escapeHtml(op.operationId)}</code></p>` : ''}
      <section class="schema-block">
        <h4>Parameters</h4>
        <table>
          <thead><tr><th>이름</th><th>위치</th><th>타입</th><th>필수</th><th>설명</th></tr></thead>
          <tbody>${renderParameterRows(op.parameters)}</tbody>
        </table>
      </section>
      ${renderSchemaTable(spec, 'Request Body', requestSchema)}
      ${response?.schema ? renderSchemaTable(spec, `Response (${response.status})`, response.schema) : ''}
    </div>
  </details>`;
}

function renderTagSection(
  spec: OpenAPIV3.Document,
  tag: string,
  operations: ApiOperation[],
): string {
  const rows = operations
    .map(
      (op) => `<tr>
        <td><span class="method ${methodClass(op.method)}">${escapeHtml(op.method)}</span></td>
        <td><code>${escapeHtml(op.path)}</code></td>
        <td>${escapeHtml(op.summary || '-')}</td>
      </tr>`,
    )
    .join('');

  const operationDetails = operations.map((op) => renderOperation(spec, op)).join('');

  return `<section class="tag-section" data-tag="${escapeHtml(tag)}" id="tag-${escapeHtml(tag).replace(/\s+/g, '-')}">
    <header class="tag-header">
      <h2>${escapeHtml(tag)}</h2>
      <span class="count">${operations.length} endpoints</span>
    </header>
    <div class="tag-overview">
      <table>
        <thead><tr><th>Method</th><th>Path</th><th>Summary</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
    </div>
    <div class="tag-operations">${operationDetails}</div>
  </section>`;
}

export function renderRedocHtml(spec: OpenAPIV3.Document): string {
  const title = spec.info?.title ?? 'API';
  const version = spec.info?.version ?? '-';
  const description = spec.info?.description ?? '';
  const generatedAt = formatGeneratedDate();

  const operations = collectOperations(spec);
  const grouped = groupOperationsByTag(operations);
  const tags = [...grouped.keys()].sort((a, b) => a.localeCompare(b, 'ko'));

  const navItems = tags
    .map((tag) => {
      const count = grouped.get(tag)?.length ?? 0;
      return `<button type="button" class="nav-item" data-tag="${escapeHtml(tag)}">${escapeHtml(tag)} <span class="nav-count">${count}</span></button>`;
    })
    .join('');

  const sections = tags
    .map((tag) => renderTagSection(spec, tag, grouped.get(tag) ?? []))
    .join('');

  return `<!DOCTYPE html>
<html lang="ko">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${escapeHtml(title)}</title>
    <style>
      :root {
        color-scheme: light;
        --bg: #f3f4f6;
        --panel: #ffffff;
        --text: #111827;
        --muted: #6b7280;
        --line: #e5e7eb;
        --accent: #2563eb;
        --sidebar-width: 280px;
      }
      * { box-sizing: border-box; }
      body {
        margin: 0;
        font-family: "Pretendard", "Segoe UI", sans-serif;
        background: var(--bg);
        color: var(--text);
      }
      .layout { display: flex; min-height: 100vh; }
      .sidebar {
        width: var(--sidebar-width);
        background: #111827;
        color: #f9fafb;
        padding: 20px 16px;
        position: sticky;
        top: 0;
        height: 100vh;
        overflow: auto;
      }
      .sidebar h1 {
        margin: 0 0 8px;
        font-size: 20px;
        line-height: 1.3;
      }
      .sidebar .meta {
        color: #9ca3af;
        font-size: 13px;
        line-height: 1.5;
        margin-bottom: 16px;
      }
      .search {
        width: 100%;
        padding: 10px 12px;
        border: 1px solid #374151;
        border-radius: 8px;
        background: #1f2937;
        color: #f9fafb;
        margin-bottom: 12px;
      }
      .nav-item {
        display: flex;
        justify-content: space-between;
        align-items: center;
        width: 100%;
        border: 0;
        background: transparent;
        color: inherit;
        text-align: left;
        padding: 10px 12px;
        border-radius: 8px;
        cursor: pointer;
        font-size: 14px;
      }
      .nav-item:hover,
      .nav-item.active {
        background: #2563eb;
      }
      .nav-count {
        color: #d1d5db;
        font-size: 12px;
      }
      .portal-back {
        display: inline-flex;
        align-items: center;
        margin-bottom: 14px;
        padding: 8px 12px;
        border-radius: 8px;
        background: #1f2937;
        color: #f9fafb;
        text-decoration: none;
        font-size: 13px;
        border: 1px solid #374151;
      }
      .portal-back:hover { background: #2563eb; border-color: #2563eb; color: #fff; }
      .content {
        flex: 1;
        padding: 24px;
        overflow: auto;
      }
      .hero {
        background: var(--panel);
        border: 1px solid var(--line);
        border-radius: 12px;
        padding: 20px;
        margin-bottom: 20px;
      }
      .hero h2 { margin: 0 0 8px; }
      .hero p { margin: 4px 0; color: var(--muted); }
      .tag-section {
        background: var(--panel);
        border: 1px solid var(--line);
        border-radius: 12px;
        padding: 20px;
        margin-bottom: 20px;
      }
      .tag-section.hidden { display: none; }
      .tag-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 12px;
        margin-bottom: 16px;
      }
      .tag-header h2 { margin: 0; font-size: 22px; }
      .count {
        color: var(--muted);
        font-size: 14px;
      }
      table {
        width: 100%;
        border-collapse: collapse;
        font-size: 14px;
      }
      th, td {
        border-bottom: 1px solid var(--line);
        padding: 8px 10px;
        text-align: left;
        vertical-align: top;
      }
      th { background: #f9fafb; }
      .tag-overview { margin-bottom: 20px; overflow: auto; }
      .operation {
        border: 1px solid var(--line);
        border-radius: 10px;
        margin-bottom: 10px;
        background: #fff;
      }
      .operation > summary {
        list-style: none;
        cursor: pointer;
        padding: 12px 14px;
        display: flex;
        align-items: center;
        gap: 10px;
        flex-wrap: wrap;
      }
      .operation > summary::-webkit-details-marker { display: none; }
      .operation[open] > summary {
        border-bottom: 1px solid var(--line);
        background: #f9fafb;
      }
      .operation-body { padding: 14px; }
      .method {
        display: inline-block;
        min-width: 58px;
        text-align: center;
        padding: 4px 8px;
        border-radius: 6px;
        font-size: 12px;
        font-weight: 700;
        color: #fff;
      }
      .method-get { background: #16a34a; }
      .method-post { background: #2563eb; }
      .method-put { background: #d97706; }
      .method-patch { background: #7c3aed; }
      .method-delete { background: #dc2626; }
      .method-options, .method-head, .method-trace { background: #6b7280; }
      .path { font-size: 13px; }
      .summary { color: var(--muted); font-size: 14px; }
      .badge {
        display: inline-block;
        padding: 2px 8px;
        border-radius: 999px;
        font-size: 11px;
      }
      .badge.deprecated { background: #fee2e2; color: #b91c1c; }
      .schema-block { margin-top: 14px; }
      .schema-block h4 { margin: 0 0 8px; font-size: 15px; }
      .desc, .meta { margin: 0 0 10px; color: var(--muted); font-size: 14px; }
      .toolbar {
        display: flex;
        gap: 8px;
        margin-bottom: 16px;
        flex-wrap: wrap;
      }
      .toolbar button {
        border: 1px solid var(--line);
        background: #fff;
        border-radius: 8px;
        padding: 8px 12px;
        cursor: pointer;
      }
      @media (max-width: 960px) {
        .layout { display: block; }
        .sidebar {
          width: auto;
          height: auto;
          position: static;
        }
      }
    </style>
  </head>
  <body>
    <div class="layout">
      <aside class="sidebar">
        ${renderPortalBackNav()}
        <h1>${escapeHtml(title)}</h1>
        <div class="meta">
          <div>버전: ${escapeHtml(version)}</div>
          <div>생성일: ${escapeHtml(generatedAt)}</div>
        </div>
        <input id="search" class="search" type="search" placeholder="API 검색..." />
        <nav id="nav">${navItems}</nav>
      </aside>
      <main class="content">
        <section class="hero">
          <h2>API 명세서</h2>
          <p>${escapeHtml(description || 'OpenAPI 기반 자동 생성 문서')}</p>
          <p>총 <strong>${operations.length}</strong> endpoints · <strong>${tags.length}</strong> categories</p>
          <div class="toolbar">
            <button type="button" id="expand-all">모두 펼치기</button>
            <button type="button" id="collapse-all">모두 접기</button>
          </div>
        </section>
        <div id="sections">${sections}</div>
      </main>
    </div>
    <script>
      const nav = document.getElementById('nav');
      const sections = [...document.querySelectorAll('.tag-section')];
      const navItems = [...document.querySelectorAll('.nav-item')];
      const search = document.getElementById('search');
      const operations = [...document.querySelectorAll('.operation')];

      function showTag(tag) {
        sections.forEach((section) => {
          section.classList.toggle('hidden', section.dataset.tag !== tag);
        });
        navItems.forEach((item) => {
          item.classList.toggle('active', item.dataset.tag === tag);
        });
      }

      nav?.addEventListener('click', (event) => {
        const button = event.target.closest('.nav-item');
        if (!button) return;
        showTag(button.dataset.tag);
      });

      if (navItems[0]) {
        showTag(navItems[0].dataset.tag);
      }

      search?.addEventListener('input', () => {
        const keyword = search.value.trim().toLowerCase();
        operations.forEach((node) => {
          const text = node.textContent?.toLowerCase() ?? '';
          node.style.display = keyword && !text.includes(keyword) ? 'none' : '';
        });
        if (keyword) {
          sections.forEach((section) => section.classList.remove('hidden'));
        } else if (navItems[0]) {
          showTag(navItems.find((item) => item.classList.contains('active'))?.dataset.tag ?? navItems[0].dataset.tag);
        }
      });

      document.getElementById('expand-all')?.addEventListener('click', () => {
        operations.forEach((node) => { node.open = true; });
      });

      document.getElementById('collapse-all')?.addEventListener('click', () => {
        operations.forEach((node) => { node.open = false; });
      });
    </script>
  </body>
</html>
`;
}
