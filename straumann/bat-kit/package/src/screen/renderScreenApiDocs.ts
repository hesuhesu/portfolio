import type { ScreenApiUsage } from '../parsers/screenApiCollector.js';
import type { ScreenRoute } from '../parsers/screenRouteParser.js';
import {
  escapeHtml,
  formatGeneratedDate,
  renderPortalBackNav,
  wrapHtmlDocument,
} from '../shared/htmlUtils.js';

function methodClass(method: string): string {
  return `method-${method.toLowerCase()}`;
}

export function renderScreenApiMarkdown(
  projectName: string,
  routes: ScreenRoute[],
  usages: ScreenApiUsage[],
): string {
  const generatedAt = new Date().toISOString();
  const lines = [
    `# ${projectName} 화면 ↔ API 매핑서`,
    '',
    `> 생성 시각: ${generatedAt}`,
    '',
    `- **화면 수**: ${routes.length}`,
    `- **API 사용 화면 수**: ${usages.length}`,
    '',
    '## 화면 목록',
    '',
    '| 화면 | 경로 | 설명 |',
    '| --- | --- | --- |',
  ];

  routes.forEach((route) => {
    lines.push(
      `| ${route.label} | \`${route.basePath}\` | ${route.description || '-'} |`,
    );
  });

  lines.push('', '---', '');

  usages.forEach((usage) => {
    lines.push(`## ${usage.screen.label}`, '');
    lines.push(`- **경로**: \`${usage.screen.basePath}\``);
    if (usage.screen.description) {
      lines.push(`- **설명**: ${usage.screen.description}`);
    }
    lines.push(`- **하위 경로**: ${usage.screen.subRoutes.map((item) => `\`${item}\``).join(', ')}`);
    lines.push('');

    if (!usage.endpoints.length) {
      lines.push('_직접 API import 없음_', '', '---', '');
      return;
    }

    lines.push('| API 함수 | Method | Path | Summary |');
    lines.push('| --- | --- | --- | --- |');
    usage.endpoints.forEach((endpoint) => {
      lines.push(
        `| \`${endpoint.functionName}\` | ${endpoint.method} | \`${endpoint.path}\` | ${endpoint.summary || '-'} |`,
      );
    });
    lines.push('', '### 참조 파일', '');
    usage.files.forEach((file) => {
      lines.push(`- \`${file.relativePath}\` — ${file.apiImports.join(', ') || file.apiCalls.join(', ')}`);
    });
    lines.push('', '---', '');
  });

  return `${lines.join('\n')}\n`;
}

export function renderScreenApiHtml(
  projectName: string,
  routes: ScreenRoute[],
  usages: ScreenApiUsage[],
): string {
  const generatedAt = formatGeneratedDate();

  const navItems = usages
    .map(
      (usage) =>
        `<button type="button" class="nav-item" data-screen="${escapeHtml(usage.screen.id)}">${escapeHtml(usage.screen.label)} <span class="badge">${usage.endpoints.length}</span></button>`,
    )
    .join('');

  const sections = usages
    .map((usage) => {
      const endpointRows = usage.endpoints.length
        ? usage.endpoints
            .map(
              (endpoint) => `<tr>
                <td><code>${escapeHtml(endpoint.functionName)}</code></td>
                <td><span class="method ${methodClass(endpoint.method)}">${escapeHtml(endpoint.method)}</span></td>
                <td><code>${escapeHtml(endpoint.path)}</code></td>
                <td>${escapeHtml(endpoint.summary || '-')}</td>
              </tr>`,
            )
            .join('')
        : '<tr><td colspan="4">직접 API import 없음</td></tr>';

      const fileList = usage.files
        .map(
          (file) =>
            `<li><code>${escapeHtml(file.relativePath)}</code> — ${escapeHtml(file.apiImports.join(', ') || file.apiCalls.join(', '))}</li>`,
        )
        .join('');

      return `<section class="section-card screen-section" data-screen="${escapeHtml(usage.screen.id)}">
        <h2>${escapeHtml(usage.screen.label)}</h2>
        <p class="muted">경로: <code>${escapeHtml(usage.screen.basePath)}</code></p>
        ${usage.screen.description ? `<p>${escapeHtml(usage.screen.description)}</p>` : ''}
        <table>
          <thead><tr><th>API 함수</th><th>Method</th><th>Path</th><th>Summary</th></tr></thead>
          <tbody>${endpointRows}</tbody>
        </table>
        <h3>참조 파일</h3>
        <ul>${fileList}</ul>
      </section>`;
    })
    .join('');

  const routeOverview = routes
    .map(
      (route) => `<tr>
        <td>${escapeHtml(route.label)}</td>
        <td><code>${escapeHtml(route.basePath)}</code></td>
        <td>${escapeHtml(route.description || '-')}</td>
      </tr>`,
    )
    .join('');

  const body = `<div class="layout">
    <aside class="sidebar">
      ${renderPortalBackNav()}
      <h1>${escapeHtml(projectName)}</h1>
      <div class="meta">
        <div>화면 ↔ API 매핑</div>
        <div>생성일: ${escapeHtml(generatedAt)}</div>
      </div>
      <input id="search" class="search" type="search" placeholder="화면/API 검색..." />
      <nav id="nav">${navItems}</nav>
    </aside>
    <main class="content">
      <section class="hero">
        <h2>화면 ↔ API 매핑서</h2>
        <p class="muted">화면 ${routes.length}개 · API 사용 화면 ${usages.length}개</p>
        <table>
          <thead><tr><th>화면</th><th>경로</th><th>설명</th></tr></thead>
          <tbody>${routeOverview}</tbody>
        </table>
      </section>
      ${sections}
    </main>
  </div>
  <script>
    const nav = document.getElementById('nav');
    const sections = [...document.querySelectorAll('.screen-section')];
    const search = document.getElementById('search');

    function showScreen(screenId) {
      sections.forEach((section) => {
        section.classList.toggle('hidden', section.dataset.screen !== screenId);
      });
      nav?.querySelectorAll('.nav-item').forEach((item) => {
        item.classList.toggle('active', item.dataset.screen === screenId);
      });
    }

    nav?.addEventListener('click', (event) => {
      const button = event.target.closest('.nav-item');
      if (!button) return;
      showScreen(button.dataset.screen);
    });

    if (nav?.querySelector('.nav-item')) {
      showScreen(nav.querySelector('.nav-item').dataset.screen);
    }

    search?.addEventListener('input', () => {
      const keyword = search.value.trim().toLowerCase();
      if (!keyword) {
        const active = nav?.querySelector('.nav-item.active')?.dataset.screen;
        if (active) showScreen(active);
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
    `${projectName} 화면 API 매핑`,
    body,
    '.screen-section.hidden { display: none; }',
  );
}
