import type { ExceptionCodeEntry } from '../parsers/exceptionEnumParser.js';
import {
  escapeHtml,
  formatGeneratedDate,
  renderPortalBackNav,
  wrapHtmlDocument,
} from '../shared/htmlUtils.js';

function groupByCategory(entries: ExceptionCodeEntry[]): Map<string, ExceptionCodeEntry[]> {
  const groups = new Map<string, ExceptionCodeEntry[]>();
  entries.forEach((entry) => {
    const list = groups.get(entry.category) ?? [];
    list.push(entry);
    groups.set(entry.category, list);
  });
  return groups;
}

export function renderErrorCodesMarkdown(
  projectName: string,
  entries: ExceptionCodeEntry[],
  sourcePath: string,
): string {
  const generatedAt = new Date().toISOString();
  const groups = groupByCategory(entries);

  const lines = [
    `# ${projectName} 에러 코드 정의서`,
    '',
    `> 생성 시각: ${generatedAt}`,
    `> 원본: \`${sourcePath}\``,
    '',
    `- **에러 코드 수**: ${entries.length}`,
    `- **카테고리 수**: ${groups.size}`,
    '',
    '## 목차',
    '',
  ];

  [...groups.keys()].forEach((category) => {
    lines.push(`- [${category}](#${category.replace(/[^\w가-힣-]/g, '-')})`);
  });

  lines.push('', '---', '');

  [...groups.entries()].forEach(([category, items]) => {
    lines.push(`## ${category}`, '');
    lines.push('| 코드 | Enum | 메시지 |');
    lines.push('| --- | --- | --- |');
    items
      .sort((a, b) => a.code.localeCompare(b.code))
      .forEach((entry) => {
        lines.push(
          `| ${entry.code} | \`${entry.name}\` | ${entry.message} |`,
        );
      });
    lines.push('');
  });

  return `${lines.join('\n')}\n`;
}

export function renderErrorCodesHtml(
  projectName: string,
  entries: ExceptionCodeEntry[],
  sourcePath: string,
): string {
  const generatedAt = formatGeneratedDate();
  const groups = groupByCategory(entries);

  const navItems = [...groups.keys()]
    .map(
      (category) =>
        `<button type="button" class="nav-item" data-target="${escapeHtml(category)}">${escapeHtml(category)} <span class="badge">${groups.get(category)?.length ?? 0}</span></button>`,
    )
    .join('');

  const sections = [...groups.entries()]
    .map(([category, items]) => {
      const rows = items
        .sort((a, b) => a.code.localeCompare(b.code))
        .map(
          (entry) => `<tr>
            <td><code>${escapeHtml(entry.code)}</code></td>
            <td><code>${escapeHtml(entry.name)}</code></td>
            <td>${escapeHtml(entry.message)}</td>
          </tr>`,
        )
        .join('');

      return `<section class="section-card" data-category="${escapeHtml(category)}">
        <h2>${escapeHtml(category)}</h2>
        <table>
          <thead><tr><th>코드</th><th>Enum</th><th>메시지</th></tr></thead>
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
        <div>에러 코드 정의서</div>
        <div>생성일: ${escapeHtml(generatedAt)}</div>
        <div>총 ${entries.length} codes</div>
      </div>
      <input id="search" class="search" type="search" placeholder="코드/메시지 검색..." />
      <nav id="nav">${navItems}</nav>
    </aside>
    <main class="content">
      <section class="hero">
        <h2>에러 코드 정의서</h2>
        <p class="muted">원본: <code>${escapeHtml(sourcePath)}</code></p>
      </section>
      ${sections}
    </main>
  </div>
  <script>
    const nav = document.getElementById('nav');
    const sections = [...document.querySelectorAll('.section-card')];
    const search = document.getElementById('search');

    nav?.addEventListener('click', (event) => {
      const button = event.target.closest('.nav-item');
      if (!button) return;
      const target = button.dataset.target;
      sections.forEach((section) => {
        section.style.display = section.dataset.category === target ? '' : 'none';
      });
      nav.querySelectorAll('.nav-item').forEach((item) => item.classList.remove('active'));
      button.classList.add('active');
    });

    nav?.querySelector('.nav-item')?.click();

    search?.addEventListener('input', () => {
      const keyword = search.value.trim().toLowerCase();
      sections.forEach((section) => {
        if (!keyword) {
          section.style.display = '';
          section.querySelectorAll('tr').forEach((row) => { row.style.display = ''; });
          return;
        }
        let visible = false;
        section.querySelectorAll('tbody tr').forEach((row) => {
          const match = row.textContent?.toLowerCase().includes(keyword);
          row.style.display = match ? '' : 'none';
          if (match) visible = true;
        });
        section.style.display = visible ? '' : 'none';
      });
    });
  </script>`;

  return wrapHtmlDocument(`${projectName} 에러 코드`, body);
}
