import fs from 'fs';
import path from 'path';

import { collectHooksApiMappings } from '../parsers/hooksApiParser.js';
import {
  renderHooksApiHtml,
  renderHooksApiMarkdown,
} from '../hooks/renderHooksApiDocs.js';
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

export const hooksProvider: DocProvider = {
  id: 'hooks',
  label: 'Hooks ↔ API 매핑서',
  description:
    'react-query hooks 와 API 레이어 함수·엔드포인트 관계를 문서화합니다.',
  formats: [
    { id: 'md', label: 'Markdown', fileName: 'hooks-api-map.md' },
    { id: 'html', label: 'Interactive HTML', fileName: 'hooks-api-map.html' },
  ],

  async discover(ctx) {
    const frontendRoot = resolveFrontendRoot(ctx.projectRoot, ctx.options);
    const hooksDir = path.join(frontendRoot, 'src/hooks');

    if (!fs.existsSync(hooksDir)) {
      return {
        providerId: 'hooks',
        providerLabel: 'Hooks ↔ API 매핑서',
        status: 'missing',
        summary: `hooks 디렉터리 없음: ${hooksDir}`,
        items: [],
      };
    }

    const collected = collectHooksApiMappings(frontendRoot);
    return {
      providerId: 'hooks',
      providerLabel: 'Hooks ↔ API 매핑서',
      status: collected.mappings.length ? 'ok' : 'partial',
      summary: `${collected.mappings.length} hooks · ${collected.categories.length} categories`,
      items: [
        { label: 'frontendRoot', value: frontendRoot },
        { label: 'hooks', value: String(collected.mappings.length) },
        { label: 'apiEndpoints', value: String(collected.endpointCount) },
      ],
    };
  },

  async generate(ctx, formatIds) {
    const projectName = String(ctx.options.projectName ?? 'Project');
    const frontendRoot = resolveFrontendRoot(ctx.projectRoot, ctx.options);
    const collected = collectHooksApiMappings(frontendRoot);
    const outputs = [];

    if (formatIds.includes('md')) {
      outputs.push({
        fileName: 'hooks-api-map.md',
        content: renderHooksApiMarkdown(projectName, collected.mappings),
      });
    }

    if (formatIds.includes('html')) {
      outputs.push({
        fileName: 'hooks-api-map.html',
        content: renderHooksApiHtml(projectName, collected.mappings),
      });
    }

    return outputs;
  },
};
