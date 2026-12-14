import fs from 'fs';
import path from 'path';

import { collectScreenApiUsage } from '../parsers/screenApiCollector.js';
import {
  renderScreenApiHtml,
  renderScreenApiMarkdown,
} from '../screen/renderScreenApiDocs.js';
import { requireOptionPath } from '../pathResolver.js';
import type { DocProvider } from '../types.js';

function resolveFrontendRoot(
  projectRoot: string,
  options: Record<string, unknown>,
): string {
  const frontendRoot = options.frontendRoot;
  if (typeof frontendRoot === 'string' && frontendRoot.trim()) {
    return frontendRoot;
  }

  return path.resolve(
    projectRoot,
    requireOptionPath(options, 'frontendDir', 'frontendDir'),
  );
}

export const screenProvider: DocProvider = {
  id: 'screen',
  label: '화면 ↔ API 매핑서',
  description:
    '라우터·페이지 소스를 분석해 화면별 API 사용 관계를 문서화합니다.',
  formats: [
    { id: 'md', label: 'Markdown', fileName: 'screen-api-map.md' },
    { id: 'html', label: 'Interactive HTML', fileName: 'screen-api-map.html' },
  ],

  async discover(ctx) {
    const frontendRoot = resolveFrontendRoot(ctx.projectRoot, ctx.options);
    const pagesDir = path.join(frontendRoot, 'src/pages');

    if (!fs.existsSync(pagesDir)) {
      return {
        providerId: 'screen',
        providerLabel: '화면 ↔ API 매핑서',
        status: 'missing',
        summary: `pages 디렉터리 없음: ${pagesDir}`,
        items: [],
      };
    }

    const collected = collectScreenApiUsage(frontendRoot);
    return {
      providerId: 'screen',
      providerLabel: '화면 ↔ API 매핑서',
      status: collected.routes.length ? 'ok' : 'partial',
      summary: `${collected.routes.length} screens · ${collected.usages.filter((usage) => usage.endpoints.length).length} with APIs`,
      items: [
        { label: 'frontendRoot', value: frontendRoot },
        {
          label: 'screens',
          value: collected.routes.map((route) => route.id).join(', '),
        },
        {
          label: 'frontendApis',
          value: String(collected.allEndpoints.length),
        },
      ],
    };
  },

  async generate(ctx, formatIds) {
    const projectName = String(ctx.options.projectName ?? 'Project');
    const frontendRoot = resolveFrontendRoot(ctx.projectRoot, ctx.options);
    const collected = collectScreenApiUsage(frontendRoot);
    const outputs = [];

    if (formatIds.includes('md')) {
      outputs.push({
        fileName: 'screen-api-map.md',
        content: renderScreenApiMarkdown(
          projectName,
          collected.routes,
          collected.usages,
        ),
      });
    }

    if (formatIds.includes('html')) {
      outputs.push({
        fileName: 'screen-api-map.html',
        content: renderScreenApiHtml(
          projectName,
          collected.routes,
          collected.usages,
        ),
      });
    }

    return outputs;
  },
};
