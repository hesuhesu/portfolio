import fs from 'fs';
import path from 'path';

import {
  escapeHtml,
  formatGeneratedDate,
  PORTAL_INDEX_HREF,
  wrapHtmlDocument,
} from '../shared/htmlUtils.js';

export type PortalDocEntry = {
  providerId: string;
  providerLabel: string;
  fileName: string;
  formatLabel: string;
  description?: string;
};

const DOC_ICONS: Record<string, string> = {
  api: '📡',
  erd: '🗂️',
  table: '📋',
  tech: '📚',
  error: '⚠️',
  screen: '🖥️',
  hooks: '🔗',
  env: '⚙️',
  deploy: '🚀',
  stack: '🧱',
  'api-diff': '🔄',
  'api-coverage': '📊',
  'mapper-spec': '🗃️',
};

/** 포털 기본 노출 — 고객·인수인계용 문서 */
const PORTAL_PUBLIC_PROVIDER_IDS = new Set([
  'api',
  'erd',
  'table',
  'stack',
  'error',
]);

/** 개발자 문서 토글 단축키 (Ctrl+Shift+D) */
const PORTAL_DEV_MODE_SHORTCUT = 'Ctrl+Shift+D';

export function filterPortalHtmlEntries(
  entries: PortalDocEntry[],
): PortalDocEntry[] {
  return entries.filter(
    (entry) =>
      entry.fileName.endsWith('.html') && entry.fileName !== PORTAL_INDEX_HREF,
  );
}

export function renderPortalHtml(
  projectName: string,
  outDir: string,
  entries: PortalDocEntry[],
): string {
  const generatedAt = formatGeneratedDate();
  const htmlEntries = filterPortalHtmlEntries(entries);

  const grouped = new Map<string, PortalDocEntry>();
  htmlEntries.forEach((entry) => {
    if (!grouped.has(entry.providerId)) {
      grouped.set(entry.providerId, entry);
    }
  });

  function renderCard(providerId: string, item: PortalDocEntry): string {
    const icon = DOC_ICONS[providerId] ?? '📄';
    const exists = fs.existsSync(path.join(outDir, item.fileName));
    const status = exists
      ? '<span class="badge ok">생성됨</span>'
      : '<span class="badge warn">미생성</span>';

    return `<a class="portal-card" href="${escapeHtml(item.fileName)}">
      <div class="portal-card-head">
        <h2>${icon} ${escapeHtml(item.providerLabel)}</h2>
        ${status}
      </div>
      <p class="muted">${escapeHtml(item.formatLabel)}</p>
    </a>`;
  }

  const publicEntries: Array<[string, PortalDocEntry]> = [];
  const devEntries: Array<[string, PortalDocEntry]> = [];

  [...grouped.entries()].forEach(([providerId, item]) => {
    if (PORTAL_PUBLIC_PROVIDER_IDS.has(providerId)) {
      publicEntries.push([providerId, item]);
      return;
    }
    devEntries.push([providerId, item]);
  });

  const publicCards = publicEntries.map(([id, item]) => renderCard(id, item)).join('');
  const devCards = devEntries.map(([id, item]) => renderCard(id, item)).join('');

  const body = `<main class="content portal" style="max-width: 1100px; margin: 0 auto; padding: 32px 24px;">
    <section class="hero">
      <h1>${escapeHtml(projectName)} 문서 포털</h1>
      <p class="muted">생성일: ${escapeHtml(generatedAt)}</p>
      <p>프로젝트 기술 문서를 한곳에서 열람할 수 있습니다.</p>
    </section>
    <div class="portal-grid">${publicCards || '<p class="muted">연결할 HTML 문서가 없습니다.</p>'}</div>
    <section id="portal-dev-section" class="portal-dev-section" hidden>
      <h2 class="portal-dev-heading">개발자 문서</h2>
      <p class="muted portal-dev-note">내부 개발·운영 참고용 문서입니다.</p>
      <div class="portal-grid">${devCards || '<p class="muted">개발자용 문서가 없습니다.</p>'}</div>
    </section>
    <p id="portal-dev-indicator" class="portal-dev-indicator" hidden aria-live="polite">개발자 문서 표시 중 · ${escapeHtml(PORTAL_DEV_MODE_SHORTCUT)} 로 숨기기</p>
  </main>
  <style>
    .portal-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
      gap: 16px;
    }
    .portal-card {
      display: block;
      background: var(--panel);
      border: 1px solid var(--line);
      border-radius: 12px;
      padding: 18px;
      text-decoration: none;
      color: inherit;
      transition: border-color 0.15s, box-shadow 0.15s;
    }
    .portal-card:hover {
      border-color: #2563eb;
      box-shadow: 0 4px 14px rgba(37, 99, 235, 0.12);
    }
    .portal-card-head {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 8px;
      margin-bottom: 8px;
    }
    .portal-card h2 { margin: 0; font-size: 18px; }
    .portal-card p { margin: 0; }
    .portal-dev-section {
      margin-top: 28px;
      padding-top: 24px;
      border-top: 1px dashed var(--line);
    }
    .portal-dev-heading {
      margin: 0 0 4px;
      font-size: 20px;
    }
    .portal-dev-note { margin: 0 0 16px; }
    .portal-dev-indicator {
      position: fixed;
      right: 16px;
      bottom: 16px;
      margin: 0;
      padding: 8px 12px;
      font-size: 12px;
      color: #374151;
      background: #f3f4f6;
      border: 1px solid var(--line);
      border-radius: 8px;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
    }
  </style>
  <script>
    (function () {
      var STORAGE_KEY = 'doc-gen-portal-dev-mode';
      var section = document.getElementById('portal-dev-section');
      var indicator = document.getElementById('portal-dev-indicator');
      if (!section) return;

      function setDevMode(enabled) {
        section.hidden = !enabled;
        if (indicator) indicator.hidden = !enabled;
        try {
          sessionStorage.setItem(STORAGE_KEY, enabled ? '1' : '0');
        } catch (e) {}
      }

      function toggleDevMode() {
        setDevMode(section.hidden);
      }

      try {
        if (sessionStorage.getItem(STORAGE_KEY) === '1') {
          setDevMode(true);
        }
      } catch (e) {}

      document.addEventListener('keydown', function (event) {
        if (!event.ctrlKey || !event.shiftKey) return;
        if (event.key !== 'D' && event.key !== 'd') return;
        event.preventDefault();
        toggleDevMode();
      });
    })();
  </script>`;

  return wrapHtmlDocument(`${projectName} 문서 포털`, body);
}
