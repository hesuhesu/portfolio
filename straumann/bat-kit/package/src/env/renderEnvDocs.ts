import type { EnvFileSnapshot } from '../parsers/envParser.js';
import {
  escapeHtml,
  formatGeneratedDate,
  renderPortalBackNav,
  wrapHtmlDocument,
} from '../shared/htmlUtils.js';

export function renderEnvSpecMarkdown(
  projectName: string,
  snapshots: EnvFileSnapshot[],
): string {
  const generatedAt = new Date().toISOString();
  const lines = [
    `# ${projectName} 환경변수 정의서`,
    '',
    `> 생성 시각: ${generatedAt}`,
    '',
    '민감 키(password, secret, token 등)는 값이 마스킹됩니다.',
    '',
    `- **파일 수**: ${snapshots.length}`,
    '',
  ];

  if (!snapshots.length) {
    lines.push('_환경변수 파일을 찾지 못했습니다._', '');
    return `${lines.join('\n')}\n`;
  }

  snapshots.forEach((snapshot) => {
    lines.push(`## ${snapshot.fileName}`, '');
    lines.push(`> 경로: \`${snapshot.filePath}\``, '');
    lines.push('| 키 | 값 | 설명 |');
    lines.push('| --- | --- | --- |');
    snapshot.entries.forEach((entry) => {
      const value = entry.masked ? '`********`' : `\`${entry.value}\``;
      lines.push(
        `| \`${entry.key}\` | ${value} | ${entry.comment ?? '-'} |`,
      );
    });
    lines.push('');
  });

  return `${lines.join('\n')}\n`;
}

export function renderEnvSpecHtml(
  projectName: string,
  snapshots: EnvFileSnapshot[],
): string {
  const generatedAt = formatGeneratedDate();

  const sections = snapshots.length
    ? snapshots
        .map((snapshot) => {
          const rows = snapshot.entries
            .map(
              (entry) => `<tr>
                <td><code>${escapeHtml(entry.key)}</code></td>
                <td>${entry.masked ? '<code>********</code>' : `<code>${escapeHtml(entry.value)}</code>`}</td>
                <td>${escapeHtml(entry.comment ?? '-')}</td>
              </tr>`,
            )
            .join('');

          return `<section class="section-card">
            <h2>${escapeHtml(snapshot.fileName)}</h2>
            <p class="muted">경로: <code>${escapeHtml(snapshot.filePath)}</code></p>
            <table>
              <thead><tr><th>키</th><th>값</th><th>설명</th></tr></thead>
              <tbody>${rows}</tbody>
            </table>
          </section>`;
        })
        .join('')
    : '<section class="section-card"><p class="muted">환경변수 파일을 찾지 못했습니다.</p></section>';

  const body = `<main class="content" style="max-width: 1100px; margin: 0 auto; padding: 24px;">
    ${renderPortalBackNav('light')}
    <section class="hero">
      <h2>환경변수 정의서</h2>
      <p class="muted">생성일: ${escapeHtml(generatedAt)} · ${snapshots.length} files</p>
      <p>민감 키(password, secret, token 등)는 값이 마스킹됩니다.</p>
    </section>
    ${sections}
  </main>`;

  return wrapHtmlDocument(`${projectName} 환경변수 정의서`, body);
}
