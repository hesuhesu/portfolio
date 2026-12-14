import type { DocProvider, DocProviderContext } from '../types.js';
import {
  formatSpecSourceLabel,
  loadOpenApiSpec,
  resolveSpecLoadContext,
} from '../api-docs/specLoader.js';
import { renderRedocHtml } from '../api-docs/renderHtml.js';
import { renderMarkdownSpec } from '../api-docs/renderMarkdown.js';
import { renderWikiSpec } from '../api-docs/renderWiki.js';
import { collectOperations } from '../api-docs/schemaRenderer.js';

function getSpecContext(ctx: DocProviderContext) {
  return resolveSpecLoadContext(ctx.projectRoot, ctx.options);
}

export const apiProvider: DocProvider = {
  id: 'api',
  label: 'API 명세서',
  description: 'SpringDoc OpenAPI 명세를 Markdown / HTML(accordion) / Wiki 로 생성합니다.',
  formats: [
    { id: 'md', label: 'Markdown', fileName: 'api-spec.md' },
    { id: 'html', label: 'Interactive HTML', fileName: 'api-spec.html' },
    { id: 'wiki', label: 'Confluence Wiki', fileName: 'api-spec-wiki.txt' },
  ],

  async discover(ctx) {
    try {
      const specCtx = getSpecContext(ctx);
      const { spec, source } = await loadOpenApiSpec(specCtx);
      const operations = collectOperations(spec);
      const pathCount = operations.length;
      const tagCount = new Set(operations.map((op) => op.tag)).size;

      return {
        providerId: 'api',
        providerLabel: 'API 명세서',
        status: 'ok',
        summary: `OpenAPI ${pathCount} paths · 출처 ${formatSpecSourceLabel(source, specCtx.specUrl)}`,
        items: [
          { label: 'paths', value: String(pathCount) },
          { label: 'tags', value: String(tagCount) },
          { label: 'source', value: formatSpecSourceLabel(source, specCtx.specUrl) },
          { label: 'title', value: spec.info?.title ?? 'API' },
        ],
      };
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      return {
        providerId: 'api',
        providerLabel: 'API 명세서',
        status: 'missing',
        summary: message,
        items: [],
        warnings: ['specUrl 또는 로컬 OpenAPI 스냅샷이 필요합니다.'],
      };
    }
  },

  async generate(ctx, formatIds) {
    const { spec } = await loadOpenApiSpec(getSpecContext(ctx));
    const outputs = [];

    if (formatIds.includes('md')) {
      outputs.push({
        fileName: 'api-spec.md',
        content: renderMarkdownSpec(spec),
      });
    }

    if (formatIds.includes('html')) {
      outputs.push({
        fileName: 'api-spec.html',
        content: renderRedocHtml(spec),
      });
    }

    if (formatIds.includes('wiki')) {
      outputs.push({
        fileName: 'api-spec-wiki.txt',
        content: renderWikiSpec(spec),
      });
    }

    return outputs;
  },
};
