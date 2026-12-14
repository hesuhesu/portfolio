import type { HookApiMapping } from '../parsers/hooksApiParser.js';
import {
  escapeHtml,
  formatGeneratedDate,
  renderPortalBackNav,
  wrapHtmlDocument,
} from '../shared/htmlUtils.js';

function methodClass(method: string): string {
  return `method-${method.toLowerCase()}`;
}

function groupByCategory(
  mappings: HookApiMapping[],
): Map<string, HookApiMapping[]> {
  const groups = new Map<string, HookApiMapping[]>();
  mappings.forEach((mapping) => {
    const list = groups.get(mapping.category) ?? [];
    list.push(mapping);
    groups.set(mapping.category, list);
  });
  return groups;
}

export function renderHooksApiMarkdown(
  projectName: string,
  mappings: HookApiMapping[],
): string {
  const generatedAt = new Date().toISOString();
  const groups = groupByCategory(mappings);
  const lines = [
    `# ${projectName} Hooks ↔ API 매핑서`,
    '',
    `> 생성 시각: ${generatedAt}`,
    '',
    `- **hooks 수**: ${mappings.length}`,
    `- **카테고리 수**: ${groups.size}`,
    '',
  ];

  [...groups.entries()].forEach(([category, items]) => {
    lines.push(`## ${category}`, '');
    lines.push('| Hook | API 함수 | Method | Path | 유형 | 파일 |');
    lines.push('| --- | --- | --- | --- | --- | --- |');
    items.forEach((item) => {
      lines.push(
        `| \`${item.hookName}\` | \`${item.apiFunction}\` | ${item.method || '-'} | \`${item.path || '-'}\` | ${item.hookType} | \`${item.hookFile}\` |`,
      );
    });
    lines.push('');
  });

  return `${lines.join('\n')}\n`;
}

export function renderHooksApiHtml(
  projectName: string,
  mappings: HookApiMapping[],
): string {
  const generatedAt = formatGeneratedDate();
  const groups = groupByCategory(mappings);
  const categories = [...groups.keys()].sort((a, b) => a.localeCompare(b, 'ko'));

  const navItems = categories
    .map(
      (category) =>
        `<button type="button" class="nav-item" data-category="${escapeHtml(category)}">${escapeHtml(category)} <span class="badge">${groups.get(category)?.length ?? 0}</span></button>`,
    )
    .join('');

  const sections = categories
    .map((category) => {
      const items = groups.get(category) ?? [];
      const rows = items
        .map(
          (item) => `<tr>
            <td><code>${escapeHtml(item.hookName)}</code></td>
            <td>${escapeHtml(item.summary)}</td>
            <td><code>${escapeHtml(item.apiFunction)}</code></td>
            <td><code>${escapeHtml(item.apiModule)}</code></td>
            <td>${item.method ? `<span class="method ${methodClass(item.method)}">${escapeHtml(item.method)}</span>` : '-'}</td>
            <td><code>${escapeHtml(item.path || '-')}</code></td>
            <td>${escapeHtml(item.hookType)}</td>
            <td><code>${escapeHtml(item.hookFile)}</code></td>
          </tr>`,
        )
        .join('');

      return `<section class="section-card hook-section" data-category="${escapeHtml(category)}">
        <h2>${escapeHtml(category)}</h2>
        <table>
          <thead><tr><th>Hook</th><th>설명</th><th>API 함수</th><th>모듈</th><th>Method</th><th>Path</th><th>유형</th><th>파일</th></tr></thead>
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
        <div>Hooks ↔ API 매핑</div>
        <div>생성일: ${escapeHtml(generatedAt)}</div>
        <div>${mappings.length} hooks · ${categories.length} categories</div>
      </div>
      <input id="search" class="search" type="search" placeholder="Hook/API 검색..." />
      <nav id="nav">${navItems}</nav>
    </aside>
    <main class="content">
      <section class="hero">
        <h2>Hooks ↔ API 매핑서</h2>
        <p class="muted">react-query hooks 와 API 레이어 함수·엔드포인트 관계를 정리한 문서입니다.</p>
      </section>
      ${sections || '<section class="section-card"><p class="muted">hooks 파일을 찾지 못했습니다.</p></section>'}
    </main>
  </div>
  <script>
    const nav = document.getElementById('nav');
    const sections = [...document.querySelectorAll('.hook-section')];
    const search = document.getElementById('search');

    function showCategory(category) {
      sections.forEach((section) => {
        section.classList.toggle('hidden', section.dataset.category !== category);
      });
      nav?.querySelectorAll('.nav-item').forEach((item) => {
        item.classList.toggle('active', item.dataset.category === category);
      });
    }

    nav?.addEventListener('click', (event) => {
      const button = event.target.closest('.nav-item');
      if (!button) return;
      showCategory(button.dataset.category);
    });

    if (nav?.querySelector('.nav-item')) {
      showCategory(nav.querySelector('.nav-item').dataset.category);
    }

    search?.addEventListener('input', () => {
      const keyword = search.value.trim().toLowerCase();
      if (!keyword) {
        const active = nav?.querySelector('.nav-item.active')?.dataset.category;
        if (active) showCategory(active);
        else sections.forEach((section) => section.classList.remove('hidden'));
        return;
      }
      sections.forEach((section) => {
        const text = section.textContent?.toLowerCase() ?? '';
        section.classList.toggle('hidden', !text.includes(keyword));
      });
    });
  </script>`;

  return wrapHtmlDocument(
    `${projectName} Hooks API 매핑`,
    body,
    '.hook-section.hidden { display: none; }',
  );
}
