/**
 * terms-of-service.md → terms-of-service.html (정적 문서용)
 * 실행: node docs/build-terms-html.mjs
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const mdPath = path.join(__dirname, 'terms-of-service.md');
const outPath = path.join(__dirname, 'terms-of-service.html');

const md = fs.readFileSync(mdPath, 'utf8');

const escapeHtml = (text) =>
  String(text ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');

const parseTable = (lines) => {
  const rows = lines.filter((line) => line.trim().startsWith('|'));
  if (rows.length < 2) return '';

  const parseRow = (line) =>
    line
      .split('|')
      .slice(1, -1)
      .map((cell) => cell.trim());

  const header = parseRow(rows[0]);
  const bodyRows = rows.slice(2).map(parseRow);

  const thead = `<thead><tr>${header.map((h) => `<th>${escapeHtml(h)}</th>`).join('')}</tr></thead>`;
  const tbody = `<tbody>${bodyRows
    .map(
      (row) =>
        `<tr>${row
          .map((cell, i) =>
            i === 0
              ? `<td class="t-left">${escapeHtml(cell)}</td>`
              : `<td class="t-left">${escapeHtml(cell)}</td>`,
          )
          .join('')}</tr>`,
    )
    .join('')}</tbody>`;

  return `<div class="terms-table-wrap"><div class="terms-table-border"><table class="terms-table">${thead}${tbody}</table></div></div>`;
};

const blocks = md.split(/\n(?=## )/);
let heroHtml = '';
let heroEffectiveDate = '';
const articlesHtml = [];

for (const block of blocks) {
  const trimmed = block.trim();
  if (!trimmed) continue;

  if (trimmed.startsWith('# 서비스')) {
    const dateMatch = trimmed.match(/\*\*시행일자:\*\* (.+)/);
    heroEffectiveDate = dateMatch?.[1] ?? '';
    continue;
  }

  if (trimmed.startsWith('## 요약')) {
    const content = trimmed.replace(/^## 요약\s*/, '');
    const beforeDivider = content.split(/\r?\n---\r?\n/)[0] ?? '';

    const introParas = beforeDivider
      .split('\n')
      .map((l) => l.trim())
      .filter((l) => l && !l.startsWith('|') && l !== '---');

    const summaryRows = beforeDivider
      .split('\n')
      .filter(
        (l) =>
          l.startsWith('|') &&
          !l.includes('---') &&
          !l.includes('항목 | 내용'),
      );

    const cards = summaryRows.map((row) => {
      const cells = row
        .split('|')
        .slice(1, -1)
        .map((c) => c.trim());
      return { label: cells[0], value: cells[1], desc: cells[2] };
    });

    heroHtml = `
      <section class="terms-hero">
        ${introParas.map((p) => `<p class="terms-hero__desc">${escapeHtml(p)}</p>`).join('')}
        <p class="terms-hero__date">시행일자 : ${escapeHtml(heroEffectiveDate)}</p>
        <ul class="terms-summary-grid">
          ${cards
            .map(
              (c) => `
          <li class="terms-summary-card">
            <span class="terms-summary-card__label">${escapeHtml(c.label)}</span>
            <strong class="terms-summary-card__value">${escapeHtml(c.value)}</strong>
            <span class="terms-summary-card__desc">${escapeHtml(c.desc)}</span>
          </li>`,
            )
            .join('')}
        </ul>
      </section>`;
    continue;
  }

  if (trimmed.startsWith('## [부록]')) {
    const tableHtml = parseTable(trimmed.split('\n'));
    articlesHtml.push(`
      <section class="terms-article">
        <header class="terms-article__head">
          <span class="terms-article__number">부록</span>
          <h2 class="terms-article__title">약관 개정 이력</h2>
        </header>
        ${tableHtml}
      </section>`);
    continue;
  }

  if (trimmed.startsWith('## 부칙')) {
    const text = trimmed
      .replace('## 부칙', '')
      .trim()
      .split('\n')
      .filter(Boolean)
      .map((l) => escapeHtml(l))
      .join('<br />');
    articlesHtml.push(`
      <section class="terms-supplement" id="terms-supplement">
        <p class="terms-supplement__title">부칙</p>
        <p class="terms-supplement__text">${text}</p>
      </section>`);
    continue;
  }

  if (!trimmed.startsWith('## 제')) continue;

  const titleMatch = trimmed.match(/^## (제\d+조) \((.+)\)/);
  if (!titleMatch) continue;

  const [, number, title] = titleMatch;
  const id = `terms-article-${number.replace('제', '').replace('조', '')}`;
  const lines = trimmed.split('\n').slice(1);
  const paragraphs = [];
  const tableLines = [];
  let caption = '';

  for (const line of lines) {
    if (line.startsWith('### ')) {
      caption = line.replace('### ', '').trim();
      continue;
    }
    if (line.startsWith('|')) {
      tableLines.push(line);
      continue;
    }
    if (line.trim() && line !== '---') paragraphs.push(line.trim());
  }

  const tableHtml =
    tableLines.length > 0
      ? `<p class="terms-table-caption">${escapeHtml(caption)}</p>${parseTable(tableLines)}`
      : '';

  articlesHtml.push(`
    <article class="terms-article" id="${id}">
      <header class="terms-article__head">
        <span class="terms-article__number">${escapeHtml(number)}</span>
        <h2 class="terms-article__title">${escapeHtml(title)}</h2>
      </header>
      ${paragraphs.map((p) => `<p class="terms-article__paragraph">${escapeHtml(p)}</p>`).join('')}
      ${tableHtml}
    </article>`);
}

const styles = fs.readFileSync(outPath, 'utf8').match(/<style>[\s\S]*?<\/style>/)?.[0] ?? '';

const html = `<!doctype html>
<html lang="ko">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>서비스 이용약관 — 관세법인 씨티엘</title>
    ${styles.replace(
      'grid-template-columns: repeat(4, 1fr);',
      'grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));',
    )}
  </head>
  <body>
    <div class="terms-doc">
      <h1 class="terms-doc__title">서비스 이용약관</h1>
      ${heroHtml}
      <div class="terms-body">
        ${articlesHtml.join('')}
      </div>
    </div>
  </body>
</html>
`;

fs.writeFileSync(outPath, html, 'utf8');
console.log('Generated', outPath);
