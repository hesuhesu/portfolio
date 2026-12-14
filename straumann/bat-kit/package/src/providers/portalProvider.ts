import {
  filterPortalHtmlEntries,
  renderPortalHtml,
  type PortalDocEntry,
} from '../portal/renderPortalHtml.js';
import type { DocProvider } from '../types.js';

export const portalProvider: DocProvider = {
  id: 'portal',
  label: '문서 포털',
  description: '산출물 HTML 문서 진입점 index.html 을 생성합니다.',
  formats: [{ id: 'html', label: 'Portal HTML', fileName: 'index.html' }],

  async discover(ctx) {
    const entries = filterPortalHtmlEntries(
      (ctx.options.portalEntries ?? []) as PortalDocEntry[],
    );

    return {
      providerId: 'portal',
      providerLabel: '문서 포털',
      status: entries.length ? 'ok' : 'partial',
      summary: `${entries.length} linked documents`,
      items: entries.slice(0, 12).map((entry) => ({
        label: entry.fileName,
        value: entry.providerLabel,
      })),
      warnings: entries.length
        ? undefined
        : ['연결할 문서 목록이 비어 있습니다.'],
    };
  },

  async generate(ctx, formatIds) {
    const projectName = String(ctx.options.projectName ?? 'Project');
    const entries = filterPortalHtmlEntries(
      (ctx.options.portalEntries ?? []) as PortalDocEntry[],
    );
    const outputs = [];

    if (formatIds.includes('html')) {
      outputs.push({
        fileName: 'index.html',
        content: renderPortalHtml(projectName, ctx.outDir, entries),
      });
    }

    return outputs;
  },
};
