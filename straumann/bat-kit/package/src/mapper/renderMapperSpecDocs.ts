/**
 * @file MyBatis 쿼리 명세서 렌더러
 * @description mapper statement 파싱 결과 → Markdown / HTML
 */
import type { MapperStatement } from '../parsers/mapperStatementParser.js';
import {
  escapeHtml,
  formatGeneratedDate,
  renderPortalBackNav,
  wrapHtmlDocument,
} from '../shared/htmlUtils.js';

function typeLabel(type: MapperStatement['type']): string {
  return type.toUpperCase();
}

function renderStatementMarkdown(stmt: MapperStatement): string {
  const tables = stmt.tables.length ? stmt.tables.join(', ') : '-';
  const ctes = stmt.cteNames.length ? stmt.cteNames.join(', ') : '-';
  const resultType = stmt.resultType?.split('.').pop() ?? '-';
  return `| \`${stmt.statementId}\` | ${typeLabel(stmt.type)} | ${tables} | ${ctes} | ${resultType} |`;
}

function groupByMapperFile(
  statements: MapperStatement[],
): Map<string, MapperStatement[]> {
  const grouped = new Map<string, MapperStatement[]>();

  statements.forEach((stmt) => {
    const existing = grouped.get(stmt.mapperRelativePath) ?? [];
    existing.push(stmt);
    grouped.set(stmt.mapperRelativePath, existing);
  });

  return grouped;
}

/** MyBatis 쿼리 명세 Markdown 생성 */
export function renderMapperSpecMarkdown(
  projectName: string,
  statements: MapperStatement[],
): string {
  const generatedAt = new Date().toISOString();
  const grouped = groupByMapperFile(statements);
  const lines = [
    `# ${projectName} MyBatis 쿼리 명세서`,
    '',
    `> 생성 시각: ${generatedAt}`,
    '',
    `- **mapper 파일 수**: ${grouped.size}`,
    `- **statement 수**: ${statements.length}`,
    '',
    '> 참조 테이블 열은 DDL/DML 증거가 있는 **물리 테이블**만 표시합니다. CTE·별칭은 별도 열에 표기합니다.',
  ];

  const typeCounts = statements.reduce(
    (acc, stmt) => {
      acc[stmt.type] += 1;
      return acc;
    },
    { select: 0, insert: 0, update: 0, delete: 0 },
  );

  lines.push(
    `- **유형**: SELECT ${typeCounts.select} · INSERT ${typeCounts.insert} · UPDATE ${typeCounts.update} · DELETE ${typeCounts.delete}`,
    '',
  );

  [...grouped.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .forEach(([mapperPath, items]) => {
      const namespace = items[0]?.namespace ?? '-';
      const javaMapper = items[0]?.javaMapperSimpleName ?? '-';

      lines.push(`## ${mapperPath}`, '');
      lines.push(`- **namespace**: \`${namespace}\``);
      lines.push(`- **Java Mapper**: \`${javaMapper}\``);
      lines.push('');
      lines.push('| statement id | 유형 | 물리 테이블 | CTE/별칭 | resultType |');
      lines.push('| --- | --- | --- | --- | --- |');
      items.forEach((stmt) => {
        lines.push(renderStatementMarkdown(stmt));
      });
      lines.push('', '---', '');
    });

  return `${lines.join('\n')}\n`;
}

/** MyBatis 쿼리 명세 HTML 생성 */
export function renderMapperSpecHtml(
  projectName: string,
  statements: MapperStatement[],
): string {
  const generatedAt = formatGeneratedDate();
  const grouped = groupByMapperFile(statements);

  const navItems = [...grouped.keys()]
    .sort()
    .map(
      (mapperPath) =>
        `<button type="button" class="nav-item" data-mapper="${escapeHtml(mapperPath)}">${escapeHtml(mapperPath)} <span class="badge">${grouped.get(mapperPath)?.length ?? 0}</span></button>`,
    )
    .join('');

  const sections = [...grouped.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([mapperPath, items]) => {
      const namespace = items[0]?.namespace ?? '-';
      const javaMapper = items[0]?.javaMapperSimpleName ?? '-';
      const rows = items
        .map(
          (stmt) => `<tr>
            <td><code>${escapeHtml(stmt.statementId)}</code></td>
            <td><span class="method method-${escapeHtml(stmt.type)}">${typeLabel(stmt.type)}</span></td>
            <td>${escapeHtml(stmt.tables.join(', ') || '-')}</td>
            <td class="muted">${escapeHtml(stmt.cteNames.join(', ') || '-')}</td>
            <td><code>${escapeHtml(stmt.resultType?.split('.').pop() ?? '-')}</code></td>
            <td><code>${escapeHtml(stmt.parameterType?.split('.').pop() ?? '-')}</code></td>
          </tr>`,
        )
        .join('');

      return `<section class="section-card mapper-section" data-mapper="${escapeHtml(mapperPath)}">
        <h2>${escapeHtml(mapperPath)}</h2>
        <p class="muted">namespace: <code>${escapeHtml(namespace)}</code> · Java: <code>${escapeHtml(javaMapper)}</code></p>
        <table>
          <thead><tr><th>statement id</th><th>유형</th><th>물리 테이블</th><th>CTE/별칭</th><th>resultType</th><th>parameterType</th></tr></thead>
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
        <div>MyBatis 쿼리 명세서</div>
        <div>생성일: ${escapeHtml(generatedAt)}</div>
        <div>${statements.length} statements · ${grouped.size} files</div>
      </div>
      <nav class="nav-list">${navItems}</nav>
    </aside>
    <main class="content">${sections}</main>
  </div>
  <script>
    document.querySelectorAll('.nav-item').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-mapper');
        const target = document.querySelector('[data-mapper="' + id + '"].mapper-section');
        target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        document.querySelectorAll('.nav-item').forEach((el) => el.classList.remove('active'));
        btn.classList.add('active');
      });
    });
    document.querySelector('.nav-item')?.classList.add('active');
  </script>
  <style>
    .method-select { color: #1d4ed8; }
    .method-insert { color: #15803d; }
    .method-update { color: #b45309; }
    .method-delete { color: #b91c1c; }
  </style>`;

  return wrapHtmlDocument(`${projectName} MyBatis 쿼리 명세서`, body);
}
