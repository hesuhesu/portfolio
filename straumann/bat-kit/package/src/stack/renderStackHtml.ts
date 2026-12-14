import type {
  BackendStackInfo,
  FrontendStackInfo,
  PackageDependency,
} from '../parsers/stackParser.js';
import {
  escapeHtml,
  formatGeneratedDate,
  renderPortalBackNav,
  wrapHtmlDocument,
} from '../shared/htmlUtils.js';

function renderPackageRows(items: PackageDependency[]): string {
  if (!items.length) {
    return '<tr><td colspan="3">없음</td></tr>';
  }

  return items
    .map(
      (item) => `<tr>
        <td><code>${escapeHtml(item.name)}</code></td>
        <td>${escapeHtml(item.version)}</td>
        <td>${escapeHtml(item.scope)}</td>
      </tr>`,
    )
    .join('');
}

export function renderStackHtml(
  projectName: string,
  frontend: FrontendStackInfo | null,
  backend: BackendStackInfo | null,
): string {
  const generatedAt = formatGeneratedDate();

  const frontendSection = frontend
    ? `<section class="section-card">
        <h2>프론트엔드</h2>
        <p class="muted">package: <code>${escapeHtml(frontend.name)}</code> · version <code>${escapeHtml(frontend.version)}</code>${frontend.nodeEngine ? ` · Node ${escapeHtml(frontend.nodeEngine)}` : ''}</p>
        <h3>dependencies (${frontend.dependencies.length})</h3>
        <table>
          <thead><tr><th>패키지</th><th>버전</th><th>구분</th></tr></thead>
          <tbody>${renderPackageRows(frontend.dependencies)}</tbody>
        </table>
        <h3>devDependencies (${frontend.devDependencies.length})</h3>
        <table>
          <thead><tr><th>패키지</th><th>버전</th><th>구분</th></tr></thead>
          <tbody>${renderPackageRows(frontend.devDependencies)}</tbody>
        </table>
      </section>`
    : '<section class="section-card"><h2>프론트엔드</h2><p class="muted">package.json 을 찾지 못했습니다.</p></section>';

  const backendRows = backend?.dependencies.length
    ? backend.dependencies
        .map(
          (dep) => `<tr>
            <td><code>${escapeHtml(`${dep.groupId}:${dep.artifactId}`)}</code></td>
            <td>${escapeHtml(dep.version ?? '(parent)')}</td>
            <td>${escapeHtml(dep.scope ?? '-')}</td>
          </tr>`,
        )
        .join('')
    : '<tr><td colspan="3">없음</td></tr>';

  const backendSection = backend
    ? `<section class="section-card">
        <h2>백엔드</h2>
        <p class="muted">
          artifact: <code>${escapeHtml(backend.artifactId)}</code>
          · version <code>${escapeHtml(backend.version)}</code>
          ${backend.packaging ? ` · packaging <code>${escapeHtml(backend.packaging)}</code>` : ''}
          ${backend.javaVersion ? ` · Java <code>${escapeHtml(backend.javaVersion)}</code>` : ''}
          ${backend.springBootVersion ? ` · Spring Boot <code>${escapeHtml(backend.springBootVersion)}</code>` : ''}
        </p>
        <table>
          <thead><tr><th>의존성</th><th>버전</th><th>scope</th></tr></thead>
          <tbody>${backendRows}</tbody>
        </table>
      </section>`
    : '<section class="section-card"><h2>백엔드</h2><p class="muted">pom.xml 을 찾지 못했습니다.</p></section>';

  const body = `<main class="content" style="max-width: 1100px; margin: 0 auto; padding: 24px;">
    ${renderPortalBackNav('light')}
    <section class="hero">
      <h2>기술 스택 명세서</h2>
      <p class="muted">생성일: ${escapeHtml(generatedAt)}</p>
      <p>프론트엔드 package.json · 백엔드 pom.xml 기반 자동 수집 문서입니다.</p>
    </section>
    ${frontendSection}
    ${backendSection}
  </main>`;

  return wrapHtmlDocument(`${projectName} 기술 스택`, body);
}
