import fs from 'fs';
import path from 'path';

import { analyzeApiDiff } from '../api-docs/apiDiffAnalyzer.js';
import {
  renderApiDiffHtml,
  renderApiDiffMarkdown,
} from '../api-docs/renderApiDiffDocs.js';
import {
  formatSpecSourceLabel,
  loadOpenApiSpec,
  resolveSpecLoadContext,
} from '../api-docs/specLoader.js';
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

export const apiDiffProvider: DocProvider = {
  id: 'api-diff',
  label: 'API 동기화 리포트',
  description:
    'OpenAPI 명세와 프론트 API layer 를 비교해 누락·불일치를 리포트합니다.',
  formats: [
    { id: 'md', label: 'Markdown', fileName: 'api-diff-report.md' },
    { id: 'html', label: 'HTML', fileName: 'api-diff-report.html' },
  ],

  async discover(ctx) {
    const frontendRoot = resolveFrontendRoot(ctx.projectRoot, ctx.options);
    const specCtx = resolveSpecLoadContext(ctx.projectRoot, ctx.options);
    const apisDir = path.join(frontendRoot, 'src/apis');
    const hasSnapshot =
      Boolean(specCtx.openApiSnapshotPath) &&
      fs.existsSync(specCtx.openApiSnapshotPath);
    const hasCache = fs.existsSync(specCtx.openApiCachePath);

    const warnings: string[] = [];
    if (!specCtx.specUrl && !hasSnapshot && !hasCache) {
      warnings.push(
        'OpenAPI 없음 — config specUrl 설정 또는 로컬 스냅샷/캐시 필요',
      );
    }
    if (!fs.existsSync(apisDir)) {
      warnings.push(`apis 디렉터리 없음: ${apisDir}`);
    }

    return {
      providerId: 'api-diff',
      providerLabel: 'API 동기화 리포트',
      status: (hasSnapshot || hasCache || specCtx.specUrl) && fs.existsSync(apisDir)
        ? 'ok'
        : 'partial',
      summary:
        hasSnapshot || hasCache || specCtx.specUrl
          ? 'OpenAPI + frontend API layer 비교 가능'
          : 'OpenAPI 스냅샷 없음',
      items: [
        { label: 'frontendRoot', value: frontendRoot },
        {
          label: 'openApiSnapshot',
          value: hasSnapshot ? specCtx.openApiSnapshotPath : 'missing',
        },
        { label: 'apisDir', value: apisDir },
      ],
      warnings: warnings.length ? warnings : undefined,
    };
  },

  async generate(ctx, formatIds) {
    const frontendRoot = resolveFrontendRoot(ctx.projectRoot, ctx.options);
    const specCtx = resolveSpecLoadContext(ctx.projectRoot, ctx.options);
    let report;

    try {
      const loaded = await loadOpenApiSpec(specCtx);
      const specSource = formatSpecSourceLabel(loaded.source, specCtx.specUrl);
      report = analyzeApiDiff(loaded.spec, frontendRoot, specSource);
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      const fallback = `# API 동기화 리포트\n\n_OpenAPI 명세를 불러오지 못했습니다._\n\n> ${message}\n`;
      return formatIds.map((formatId) => ({
        fileName: formatId === 'html' ? 'api-diff-report.html' : 'api-diff-report.md',
        content:
          formatId === 'html'
            ? renderApiDiffHtml({
                generatedAt: new Date().toISOString(),
                specSource: 'unavailable',
                specEndpointCount: 0,
                frontendEndpointCount: 0,
                onlyInSpec: [],
                onlyInFrontend: [],
                matched: [],
              })
            : fallback,
      }));
    }

    const outputs = [];
    if (formatIds.includes('md')) {
      outputs.push({
        fileName: 'api-diff-report.md',
        content: renderApiDiffMarkdown(report),
      });
    }
    if (formatIds.includes('html')) {
      outputs.push({
        fileName: 'api-diff-report.html',
        content: renderApiDiffHtml(report),
      });
    }

    return outputs;
  },
};
