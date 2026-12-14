import type { MarkdownSource } from '../parsers/markdownCollector.js';
import {
  escapeHtml,
  formatGeneratedDate,
  renderPortalBackNav,
  wrapHtmlDocument,
} from '../shared/htmlUtils.js';
import { markdownToHtml } from '../shared/markdownToHtml.js';

export function renderTechHtml(
  projectName: string,
  sources: MarkdownSource[],
): string {
  const generatedAt = formatGeneratedDate();

  const navItems = sources
    .map(
      (source) =>
        `<button type="button" class="nav-item" data-doc="${escapeHtml(source.relativePath)}">${escapeHtml(source.title)}</button>`,
    )
    .join('');

  const sections = sources
    .map(
      (source) => `<section class="section-card tech-section" data-doc="${escapeHtml(source.relativePath)}">
        <h2>${escapeHtml(source.title)}</h2>
        <p class="muted">원본: <code>${escapeHtml(source.relativePath)}</code></p>
        <div class="md-body">${markdownToHtml(source.content.trim())}</div>
      </section>`,
    )
    .join('');

  const body = `<div class="layout">
    <aside class="sidebar">
      ${renderPortalBackNav()}
      <h1>${escapeHtml(projectName)}</h1>
      <div class="meta">
        <div>기술 명세서</div>
        <div>생성일: ${escapeHtml(generatedAt)}</div>
        <div>${sources.length} documents</div>
      </div>
      <input id="search" class="search" type="search" placeholder="문서 검색..." />
      <nav id="nav">${navItems}</nav>
    </aside>
    <main class="content">
      <section class="hero">
        <h2>기술 명세서</h2>
        <p class="muted">프로젝트 내 기술 문서·규칙 파일을 수집·병합한 문서입니다.</p>
      </section>
      ${sections || '<section class="section-card"><p class="muted">수집된 문서가 없습니다.</p></section>'}
    </main>
  </div>
  <script>
    const nav = document.getElementById('nav');
    const sections = [...document.querySelectorAll('.tech-section')];
    const search = document.getElementById('search');

    function showDoc(docId) {
      sections.forEach((section) => {
        section.classList.toggle('hidden', section.dataset.doc !== docId);
      });
      nav?.querySelectorAll('.nav-item').forEach((item) => {
        item.classList.toggle('active', item.dataset.doc === docId);
      });
    }

    nav?.addEventListener('click', (event) => {
      const button = event.target.closest('.nav-item');
      if (!button) return;
      showDoc(button.dataset.doc);
    });

    if (nav?.querySelector('.nav-item')) {
      showDoc(nav.querySelector('.nav-item').dataset.doc);
    }

    search?.addEventListener('input', () => {
      const keyword = search.value.trim().toLowerCase();
      if (!keyword) {
        const active = nav?.querySelector('.nav-item.active')?.dataset.doc;
        if (active) showDoc(active);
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
    `${projectName} 기술 명세서`,
    body,
  `.tech-section.hidden { display: none; }
    .md-body h1, .md-body h2, .md-body h3 { margin-top: 1.2em; }
    .md-body pre {
      background: #f9fafb;
      border: 1px solid var(--line);
      border-radius: 8px;
      padding: 12px;
      overflow: auto;
    }
    .md-body blockquote {
      margin: 0;
      padding: 10px 14px;
      border-left: 4px solid #2563eb;
      background: #eff6ff;
      color: #1e3a8a;
    }`,
  );
}
