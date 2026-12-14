export function formatGeneratedDate(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export const PORTAL_INDEX_HREF = 'index.html';

export function renderPortalBackNav(variant: 'dark' | 'light' = 'dark'): string {
  const className =
    variant === 'light' ? 'portal-back portal-back--light' : 'portal-back';
  return `<a class="${className}" href="${PORTAL_INDEX_HREF}">← 문서 포털</a>`;
}

export const DOC_BASE_STYLES = `
  :root {
    color-scheme: light;
    --bg: #f3f4f6;
    --panel: #ffffff;
    --text: #111827;
    --muted: #6b7280;
    --line: #e5e7eb;
    --accent: #2563eb;
    --sidebar-width: 280px;
  }
  * { box-sizing: border-box; }
  body {
    margin: 0;
    font-family: "Pretendard", "Segoe UI", sans-serif;
    background: var(--bg);
    color: var(--text);
    line-height: 1.5;
  }
  .layout { display: flex; min-height: 100vh; }
  .sidebar {
    width: var(--sidebar-width);
    background: #111827;
    color: #f9fafb;
    padding: 20px 16px;
    position: sticky;
    top: 0;
    height: 100vh;
    overflow: auto;
  }
  .sidebar h1 { margin: 0 0 8px; font-size: 20px; }
  .sidebar .meta { color: #9ca3af; font-size: 13px; margin-bottom: 16px; }
  .search {
    width: 100%;
    padding: 10px 12px;
    border: 1px solid #374151;
    border-radius: 8px;
    background: #1f2937;
    color: #f9fafb;
    margin-bottom: 12px;
  }
  .nav-item {
    display: flex;
    justify-content: space-between;
    width: 100%;
    border: 0;
    background: transparent;
    color: inherit;
    text-align: left;
    padding: 10px 12px;
    border-radius: 8px;
    cursor: pointer;
    font-size: 14px;
  }
  .nav-item:hover, .nav-item.active { background: #2563eb; }
  .content { flex: 1; padding: 24px; overflow: auto; }
  .hero, .section-card {
    background: var(--panel);
    border: 1px solid var(--line);
    border-radius: 12px;
    padding: 20px;
    margin-bottom: 20px;
  }
  .hero h2, .section-card h2 { margin: 0 0 8px; }
  .hero p, .muted { color: var(--muted); font-size: 14px; }
  table {
    width: 100%;
    border-collapse: collapse;
    font-size: 14px;
  }
  th, td {
    border-bottom: 1px solid var(--line);
    padding: 8px 10px;
    text-align: left;
    vertical-align: top;
  }
  th { background: #f9fafb; }
  code { font-size: 13px; }
  .badge {
    display: inline-block;
    padding: 2px 8px;
    border-radius: 999px;
    font-size: 11px;
    background: #e5e7eb;
    color: #374151;
  }
  .badge.warn { background: #fef3c7; color: #92400e; }
  .badge.ok { background: #dcfce7; color: #166534; }
  .method {
    display: inline-block;
    min-width: 58px;
    text-align: center;
    padding: 4px 8px;
    border-radius: 6px;
    font-size: 12px;
    font-weight: 700;
    color: #fff;
  }
  .method-get { background: #16a34a; }
  .method-post { background: #2563eb; }
  .method-put { background: #d97706; }
  .method-patch { background: #7c3aed; }
  .method-delete { background: #dc2626; }
  details {
    border: 1px solid var(--line);
    border-radius: 10px;
    margin-bottom: 10px;
    background: #fff;
  }
  details > summary {
    list-style: none;
    cursor: pointer;
    padding: 12px 14px;
    font-weight: 600;
  }
  details > summary::-webkit-details-marker { display: none; }
  details[open] > summary { border-bottom: 1px solid var(--line); background: #f9fafb; }
  details .body { padding: 14px; }
  .portal-back {
    display: inline-flex;
    align-items: center;
    margin-bottom: 14px;
    padding: 8px 12px;
    border-radius: 8px;
    background: #1f2937;
    color: #f9fafb;
    text-decoration: none;
    font-size: 13px;
    border: 1px solid #374151;
  }
  .portal-back:hover { background: #2563eb; border-color: #2563eb; color: #fff; }
  .portal-back--light {
    background: #fff;
    color: var(--text);
    border: 1px solid var(--line);
  }
  .portal-back--light:hover {
    background: #eff6ff;
    border-color: #2563eb;
    color: #2563eb;
  }
  @media (max-width: 960px) {
    .layout { display: block; }
    .sidebar { width: auto; height: auto; position: static; }
  }
`;

export function wrapHtmlDocument(
  title: string,
  body: string,
  extraStyles = '',
): string {
  return `<!DOCTYPE html>
<html lang="ko">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${escapeHtml(title)}</title>
    <style>${DOC_BASE_STYLES}${extraStyles}</style>
  </head>
  <body>${body}</body>
</html>
`;
}
