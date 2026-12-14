import { escapeHtml } from './htmlUtils.js';

function renderInline(text: string): string {
  return escapeHtml(text)
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\*([^*]+)\*/g, '<em>$1</em>');
}

function isTableRow(line: string): boolean {
  return line.trim().startsWith('|') && line.trim().endsWith('|');
}

function renderTable(rows: string[]): string {
  if (rows.length < 2) return `<p>${renderInline(rows[0] ?? '')}</p>`;

  const headerCells = rows[0]
    .split('|')
    .slice(1, -1)
    .map((cell) => cell.trim());
  const bodyRows = rows.slice(2);

  const head = headerCells
    .map((cell) => `<th>${renderInline(cell)}</th>`)
    .join('');
  const body = bodyRows
    .map((row) => {
      const cells = row
        .split('|')
        .slice(1, -1)
        .map((cell) => `<td>${renderInline(cell.trim())}</td>`)
        .join('');
      return `<tr>${cells}</tr>`;
    })
    .join('');

  return `<table><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table>`;
}

export function markdownToHtml(markdown: string): string {
  const lines = markdown.replace(/\r\n/g, '\n').split('\n');
  const parts: string[] = [];
  let index = 0;

  while (index < lines.length) {
    const line = lines[index];

    if (line.trim() === '') {
      index += 1;
      continue;
    }

    if (line.trim() === '---') {
      parts.push('<hr />');
      index += 1;
      continue;
    }

    if (line.startsWith('```')) {
      const codeLines: string[] = [];
      index += 1;
      while (index < lines.length && !lines[index].startsWith('```')) {
        codeLines.push(lines[index]);
        index += 1;
      }
      index += 1;
      parts.push(`<pre><code>${escapeHtml(codeLines.join('\n'))}</code></pre>`);
      continue;
    }

    if (isTableRow(line)) {
      const tableRows: string[] = [];
      while (index < lines.length && isTableRow(lines[index])) {
        tableRows.push(lines[index]);
        index += 1;
      }
      parts.push(renderTable(tableRows));
      continue;
    }

    if (line.startsWith('### ')) {
      parts.push(`<h3>${renderInline(line.slice(4))}</h3>`);
      index += 1;
      continue;
    }

    if (line.startsWith('## ')) {
      parts.push(`<h2>${renderInline(line.slice(3))}</h2>`);
      index += 1;
      continue;
    }

    if (line.startsWith('# ')) {
      parts.push(`<h1>${renderInline(line.slice(2))}</h1>`);
      index += 1;
      continue;
    }

    if (line.startsWith('> ')) {
      const quoteLines: string[] = [];
      while (index < lines.length && lines[index].startsWith('> ')) {
        quoteLines.push(lines[index].slice(2));
        index += 1;
      }
      parts.push(`<blockquote><p>${renderInline(quoteLines.join(' '))}</p></blockquote>`);
      continue;
    }

    if (/^[-*]\s+/.test(line)) {
      const items: string[] = [];
      while (index < lines.length && /^[-*]\s+/.test(lines[index])) {
        items.push(`<li>${renderInline(lines[index].replace(/^[-*]\s+/, ''))}</li>`);
        index += 1;
      }
      parts.push(`<ul>${items.join('')}</ul>`);
      continue;
    }

    const paragraphLines: string[] = [];
    while (
      index < lines.length &&
      lines[index].trim() !== '' &&
      !lines[index].startsWith('#') &&
      !lines[index].startsWith('```') &&
      !lines[index].startsWith('> ') &&
      !/^[-*]\s+/.test(lines[index]) &&
      lines[index].trim() !== '---' &&
      !isTableRow(lines[index])
    ) {
      paragraphLines.push(lines[index]);
      index += 1;
    }
    parts.push(`<p>${renderInline(paragraphLines.join(' '))}</p>`);
  }

  return parts.join('\n');
}
