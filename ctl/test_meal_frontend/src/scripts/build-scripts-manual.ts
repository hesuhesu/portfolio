/**
 * @file scripts 매뉴얼 HTML 빌드
 * @description README.md · generate-api-layer-manual.md → scripts-manual.html
 * @usage npm run scripts:manual
 */
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const SCRIPTS_DIR = __dirname;

type ManualDoc = {
  id: string;
  title: string;
  sourceFile: string;
};

const DOCS: ManualDoc[] = [
  {
    id: 'scripts-readme',
    title: 'Scripts 매뉴얼',
    sourceFile: 'README.md',
  },
  {
    id: 'api-layer-manual',
    title: 'API Layer Generator',
    sourceFile: 'generate-api-layer-manual.md',
  },
];

/** HTML 이스케이프 */
function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/** 인라인 마크다운(굵게·기울임·코드·링크) */
function renderInline(text: string): string {
  let out = escapeHtml(text);
  out = out.replace(/`([^`]+)`/g, '<code>$1</code>');
  out = out.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  out = out.replace(/\*([^*]+)\*/g, '<em>$1</em>');
  out = out.replace(
    /\[([^\]]+)\]\(([^)]+)\)/g,
    '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>',
  );
  return out;
}

type TocItem = { level: number; id: string; text: string };

/** 마크다운 → HTML + 목차 */
function markdownToHtml(markdown: string, docId: string): {
  html: string;
  toc: TocItem[];
} {
  const lines = markdown.replace(/\r\n/g, '\n').split('\n');
  const toc: TocItem[] = [];
  const htmlParts: string[] = [];

  let i = 0;
  let inCode = false;
  let codeLang = '';
  let codeLines: string[] = [];
  let listType: 'ul' | 'ol' | null = null;
  let tableRows: string[][] = [];

  const closeList = () => {
    if (listType) {
      htmlParts.push(`</${listType}>`);
      listType = null;
    }
  };

  const flushTable = () => {
    if (tableRows.length === 0) return;
    const [header, ...body] = tableRows;
    htmlParts.push('<table>');
    htmlParts.push('<thead><tr>');
    header.forEach((cell) => {
      htmlParts.push(`<th>${renderInline(cell.trim())}</th>`);
    });
    htmlParts.push('</tr></thead><tbody>');
    body.forEach((row) => {
      htmlParts.push('<tr>');
      row.forEach((cell) => {
        htmlParts.push(`<td>${renderInline(cell.trim())}</td>`);
      });
      htmlParts.push('</tr>');
    });
    htmlParts.push('</tbody></table>');
    tableRows = [];
  };

  const pushHeading = (level: number, text: string) => {
    const slugBase = text
      .toLowerCase()
      .replace(/[^\w가-힣\s-]/g, '')
      .trim()
      .replace(/\s+/g, '-');
    const id = `${docId}-${slugBase}-${toc.length}`;
    toc.push({ level, id, text });
    htmlParts.push(`<h${level} id="${id}">${renderInline(text)}</h${level}>`);
  };

  while (i < lines.length) {
    const line = lines[i];

    // fenced code block
    if (line.startsWith('```')) {
      if (!inCode) {
        closeList();
        flushTable();
        inCode = true;
        codeLang = line.slice(3).trim();
        codeLines = [];
      } else {
        const langClass = codeLang ? ` class="language-${codeLang}"` : '';
        htmlParts.push(
          `<pre><code${langClass}>${escapeHtml(codeLines.join('\n'))}</code></pre>`,
        );
        inCode = false;
        codeLang = '';
        codeLines = [];
      }
      i++;
      continue;
    }

    if (inCode) {
      codeLines.push(line);
      i++;
      continue;
    }

    // table row
    if (line.includes('|') && line.trim().startsWith('|')) {
      closeList();
      const cells = line
        .split('|')
        .slice(1, -1)
        .map((c) => c.trim());
      // separator row (---)
      if (cells.every((c) => /^:?-+:?$/.test(c))) {
        i++;
        continue;
      }
      tableRows.push(cells);
      i++;
      continue;
    }
    flushTable();

    if (!line.trim()) {
      closeList();
      i++;
      continue;
    }

    if (/^---+$/.test(line.trim())) {
      closeList();
      htmlParts.push('<hr />');
      i++;
      continue;
    }

    const headingMatch = line.match(/^(#{1,6})\s+(.+)$/);
    if (headingMatch) {
      closeList();
      pushHeading(headingMatch[1].length, headingMatch[2]);
      i++;
      continue;
    }

    if (line.startsWith('> ')) {
      closeList();
      htmlParts.push(`<blockquote>${renderInline(line.slice(2))}</blockquote>`);
      i++;
      continue;
    }

    const ulMatch = line.match(/^(\s*)[-*]\s+(.+)$/);
    if (ulMatch) {
      if (listType !== 'ul') {
        closeList();
        listType = 'ul';
        htmlParts.push('<ul>');
      }
      htmlParts.push(`<li>${renderInline(ulMatch[2])}</li>`);
      i++;
      continue;
    }

    const olMatch = line.match(/^(\s*)\d+\.\s+(.+)$/);
    if (olMatch) {
      if (listType !== 'ol') {
        closeList();
        listType = 'ol';
        htmlParts.push('<ol>');
      }
      htmlParts.push(`<li>${renderInline(olMatch[2])}</li>`);
      i++;
      continue;
    }

    closeList();
    htmlParts.push(`<p>${renderInline(line)}</p>`);
    i++;
  }

  closeList();
  flushTable();

  if (inCode && codeLines.length) {
    htmlParts.push(
      `<pre><code>${escapeHtml(codeLines.join('\n'))}</code></pre>`,
    );
  }

  return { html: htmlParts.join('\n'), toc };
}

function buildTocHtml(toc: TocItem[]): string {
  if (toc.length === 0) return '';
  return toc
    .map((item) => {
      const indent = item.level > 2 ? ' class="toc-sub"' : '';
      return `<li${indent}><a href="#${item.id}">${escapeHtml(item.text)}</a></li>`;
    })
    .join('\n');
}

function buildPage(sections: Array<{ doc: ManualDoc; html: string; toc: TocItem[] }>): string {
  const navItems = sections
    .map(
      (s, idx) =>
        `<button type="button" class="nav-tab${idx === 0 ? ' active' : ''}" data-target="${s.doc.id}">${escapeHtml(s.doc.title)}</button>`,
    )
    .join('\n');

  const panels = sections
    .map((s, idx) => {
      const tocHtml = buildTocHtml(s.toc);
      return `
<section id="${s.doc.id}" class="doc-panel${idx === 0 ? ' active' : ''}">
  <aside class="doc-toc">
    <h2>목차</h2>
    <ul>${tocHtml}</ul>
    <p class="doc-source">원본: <code>${escapeHtml(s.doc.sourceFile)}</code></p>
  </aside>
  <article class="doc-content">${s.html}</article>
</section>`;
    })
    .join('\n');

  const generatedAt = new Date().toISOString();

  return `<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>test_meal_frontend — Scripts 매뉴얼</title>
  <style>
    :root {
      --bg: #0f1419;
      --surface: #1a2332;
      --surface-2: #243044;
      --text: #e6edf3;
      --muted: #8b949e;
      --accent: #58a6ff;
      --accent-dim: #388bfd33;
      --border: #30363d;
      --code-bg: #161b22;
      --success: #3fb950;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      font-family: "Segoe UI", "Apple SD Gothic Neo", "Malgun Gothic", sans-serif;
      background: var(--bg);
      color: var(--text);
      line-height: 1.65;
    }
    header {
      position: sticky;
      top: 0;
      z-index: 10;
      background: var(--surface);
      border-bottom: 1px solid var(--border);
      padding: 1rem 1.5rem;
    }
    header h1 {
      margin: 0 0 0.75rem;
      font-size: 1.25rem;
      font-weight: 600;
    }
    header p {
      margin: 0 0 0.75rem;
      color: var(--muted);
      font-size: 0.875rem;
    }
    .nav-tabs {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
    }
    .nav-tab {
      background: var(--surface-2);
      border: 1px solid var(--border);
      color: var(--text);
      padding: 0.45rem 0.9rem;
      border-radius: 6px;
      cursor: pointer;
      font-size: 0.875rem;
    }
    .nav-tab:hover { border-color: var(--accent); }
    .nav-tab.active {
      background: var(--accent-dim);
      border-color: var(--accent);
      color: var(--accent);
    }
    main { max-width: 1200px; margin: 0 auto; padding: 1.5rem; }
    .doc-panel { display: none; grid-template-columns: 240px 1fr; gap: 2rem; }
    .doc-panel.active { display: grid; }
    @media (max-width: 900px) {
      .doc-panel.active { grid-template-columns: 1fr; }
      .doc-toc { position: static !important; }
    }
    .doc-toc {
      position: sticky;
      top: 7rem;
      align-self: start;
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 8px;
      padding: 1rem;
      max-height: calc(100vh - 8rem);
      overflow-y: auto;
      font-size: 0.8125rem;
    }
    .doc-toc h2 {
      margin: 0 0 0.75rem;
      font-size: 0.75rem;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: var(--muted);
    }
    .doc-toc ul { list-style: none; margin: 0; padding: 0; }
    .doc-toc li { margin: 0.25rem 0; }
    .doc-toc li.toc-sub { padding-left: 0.75rem; }
    .doc-toc a {
      color: var(--muted);
      text-decoration: none;
    }
    .doc-toc a:hover { color: var(--accent); }
    .doc-source {
      margin-top: 1rem;
      padding-top: 0.75rem;
      border-top: 1px solid var(--border);
      color: var(--muted);
      font-size: 0.75rem;
    }
    .doc-content h1, .doc-content h2, .doc-content h3, .doc-content h4 {
      scroll-margin-top: 6rem;
      line-height: 1.3;
    }
    .doc-content h1 { font-size: 1.75rem; margin-top: 0; }
    .doc-content h2 {
      font-size: 1.35rem;
      margin-top: 2rem;
      padding-bottom: 0.35rem;
      border-bottom: 1px solid var(--border);
    }
    .doc-content h3 { font-size: 1.1rem; margin-top: 1.5rem; }
    .doc-content p { margin: 0.75rem 0; }
    .doc-content code {
      background: var(--code-bg);
      padding: 0.15em 0.4em;
      border-radius: 4px;
      font-size: 0.875em;
      font-family: Consolas, "Courier New", monospace;
    }
    .doc-content pre {
      background: var(--code-bg);
      border: 1px solid var(--border);
      border-radius: 8px;
      padding: 1rem;
      overflow-x: auto;
      font-size: 0.8125rem;
      line-height: 1.5;
    }
    .doc-content pre code {
      background: none;
      padding: 0;
    }
    .doc-content blockquote {
      margin: 1rem 0;
      padding: 0.75rem 1rem;
      border-left: 3px solid var(--accent);
      background: var(--accent-dim);
      color: var(--muted);
    }
    .doc-content ul, .doc-content ol {
      padding-left: 1.5rem;
      margin: 0.75rem 0;
    }
    .doc-content table {
      width: 100%;
      border-collapse: collapse;
      margin: 1rem 0;
      font-size: 0.875rem;
    }
    .doc-content th, .doc-content td {
      border: 1px solid var(--border);
      padding: 0.5rem 0.75rem;
      text-align: left;
    }
    .doc-content th { background: var(--surface-2); }
    .doc-content hr {
      border: none;
      border-top: 1px solid var(--border);
      margin: 2rem 0;
    }
    .doc-content a { color: var(--accent); }
    footer {
      text-align: center;
      padding: 2rem;
      color: var(--muted);
      font-size: 0.75rem;
    }
  </style>
</head>
<body>
  <header>
    <h1>test_meal_frontend — Scripts 매뉴얼</h1>
    <p>생성 시각: ${generatedAt} · <code>npm run scripts:manual</code> 로 갱신</p>
    <nav class="nav-tabs" aria-label="문서 탭">${navItems}</nav>
  </header>
  <main>${panels}</main>
  <footer>test_meal_frontend/src/scripts · MD 원본과 함께 유지하세요</footer>
  <script>
    document.querySelectorAll('.nav-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.dataset.target;
        document.querySelectorAll('.nav-tab').forEach((b) => b.classList.remove('active'));
        document.querySelectorAll('.doc-panel').forEach((p) => p.classList.remove('active'));
        btn.classList.add('active');
        document.getElementById(target)?.classList.add('active');
      });
    });
  </script>
</body>
</html>`;
}

async function main() {
  const sections: Array<{ doc: ManualDoc; html: string; toc: TocItem[] }> = [];

  for (const doc of DOCS) {
    const mdPath = path.join(SCRIPTS_DIR, doc.sourceFile);
    const markdown = await fs.readFile(mdPath, 'utf-8');
    const { html, toc } = markdownToHtml(markdown, doc.id);
    sections.push({ doc, html, toc });
  }

  const outputPath = path.join(SCRIPTS_DIR, 'scripts-manual.html');
  await fs.writeFile(outputPath, buildPage(sections), 'utf-8');
  console.log(`✅ scripts manual built: ${outputPath}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
