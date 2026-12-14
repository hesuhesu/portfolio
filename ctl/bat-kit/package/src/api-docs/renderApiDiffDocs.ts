import type { ApiDiffReport } from './apiDiffAnalyzer.js';
import {
  escapeHtml,
  formatGeneratedDate,
  renderPortalBackNav,
  wrapHtmlDocument,
} from '../shared/htmlUtils.js';

function renderListSection(title: string, items: string[]): string {
  if (!items.length) {
    return `## ${title}\n\n_없음_\n`;
  }
  return `## ${title}\n\n${items.map((item) => `- \`${item}\``).join('\n')}\n`;
}

export function renderApiDiffMarkdown(report: ApiDiffReport): string {
  const lines = [
    '# API 동기화 리포트',
    '',
    `> 생성 시각: ${report.generatedAt}`,
    `> OpenAPI 출처: ${report.specSource}`,
    '',
    '## 요약',
    '',
    `- OpenAPI endpoints: **${report.specEndpointCount}**`,
    `- Frontend API layer: **${report.frontendEndpointCount}**`,
    `- 일치: **${report.matched.length}**`,
    `- OpenAPI에만 존재: **${report.onlyInSpec.length}**`,
    `- Frontend에만 존재: **${report.onlyInFrontend.length}**`,
    '',
    renderListSection('OpenAPI에만 존재 (프론트 미구현 가능)', report.onlyInSpec),
    renderListSection('Frontend에만 존재 (스펙 누락/경로 불일치 가능)', report.onlyInFrontend),
  ];

  if (report.baselineDiff) {
    lines.push(
      '## baseline 대비 변경 (api-spec.json → current-api.json)',
      '',
      renderListSection('추가됨', report.baselineDiff.added),
      renderListSection('제거됨', report.baselineDiff.removed),
      renderListSection('summary 변경', report.baselineDiff.changed),
    );
  } else {
    lines.push(
      '## baseline 대비 변경',
      '',
      '_`src/apis/api-spec.json` 이 없어 baseline 비교를 생략했습니다._',
      '',
    );
  }

  return `${lines.join('\n')}\n`;
}

export function renderApiDiffHtml(report: ApiDiffReport): string {
  const list = (items: string[]) =>
    items.length
      ? `<ul>${items.map((item) => `<li><code>${escapeHtml(item)}</code></li>`).join('')}</ul>`
      : '<p class="muted">없음</p>';

  const body = `<main class="content" style="max-width: 1100px; margin: 0 auto; padding: 24px;">
    ${renderPortalBackNav('light')}
    <section class="hero">
      <h2>API 동기화 리포트</h2>
      <p class="muted">생성일: ${escapeHtml(formatGeneratedDate(new Date(report.generatedAt)))} · 출처: ${escapeHtml(report.specSource)}</p>
      <table>
        <tbody>
          <tr><th>OpenAPI</th><td>${report.specEndpointCount}</td></tr>
          <tr><th>Frontend layer</th><td>${report.frontendEndpointCount}</td></tr>
          <tr><th>일치</th><td>${report.matched.length}</td></tr>
          <tr><th>OpenAPI only</th><td>${report.onlyInSpec.length}</td></tr>
          <tr><th>Frontend only</th><td>${report.onlyInFrontend.length}</td></tr>
        </tbody>
      </table>
    </section>
    <section class="section-card"><h2>OpenAPI에만 존재</h2>${list(report.onlyInSpec)}</section>
    <section class="section-card"><h2>Frontend에만 존재</h2>${list(report.onlyInFrontend)}</section>
    <section class="section-card">
      <h2>baseline 대비 변경</h2>
      ${
        report.baselineDiff
          ? `<h3>추가됨</h3>${list(report.baselineDiff.added)}
             <h3>제거됨</h3>${list(report.baselineDiff.removed)}
             <h3>summary 변경</h3>${list(report.baselineDiff.changed)}`
          : '<p class="muted">api-spec.json 이 없어 비교를 생략했습니다.</p>'
      }
    </section>
  </main>`;

  return wrapHtmlDocument('API 동기화 리포트', body);
}
