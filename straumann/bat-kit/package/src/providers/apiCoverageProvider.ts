/**
 * @file API 커버리지 provider
 * @description OpenAPI · API layer · hooks · 화면 교차 분석 문서 생성
 */
import fs from 'fs';
import path from 'path';

import {
  formatSpecSourceLabel,
  loadOpenApiSpec,
  resolveSpecLoadContext,
} from '../api-docs/specLoader.js';
import { analyzeApiCoverage } from '../parsers/apiCoverageAnalyzer.js';
import {
  renderApiCoverageHtml,
  renderApiCoverageMarkdown,
} from '../coverage/renderApiCoverageDocs.js';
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

export const apiCoverageProvider: DocProvider = {
  id: 'api-coverage',
  label: 'API 커버리지 매트릭스',
  description:
    'OpenAPI·프론트 API layer·hooks·화면 사용처를 교차 분석해 미사용·우회 호출을 찾습니다.',
  formats: [
    { id: 'md', label: 'Markdown', fileName: 'api-coverage.md' },
    { id: 'html', label: 'Interactive HTML', fileName: 'api-coverage.html' },
  ],

  async discover(ctx) {
    const frontendRoot = resolveFrontendRoot(ctx.projectRoot, ctx.options);
    const specCtx = resolveSpecLoadContext(ctx.projectRoot, ctx.options);
    const hooksDir = path.join(frontendRoot, 'src/hooks');
    const pagesDir = path.join(frontendRoot, 'src/pages');
    const hasSnapshot =
      Boolean(specCtx.openApiSnapshotPath) &&
      fs.existsSync(specCtx.openApiSnapshotPath);
    const hasCache = fs.existsSync(specCtx.openApiCachePath);

    const warnings: string[] = [];
    if (!specCtx.specUrl && !hasSnapshot && !hasCache) {
      warnings.push('OpenAPI 없음 — config specUrl 또는 로컬 스냅샷/캐시 필요');
    }
    if (!fs.existsSync(hooksDir)) {
      warnings.push(`hooks 디렉터리 없음: ${hooksDir}`);
    }
    if (!fs.existsSync(pagesDir)) {
      warnings.push(`pages 디렉터리 없음: ${pagesDir}`);
    }

    return {
      providerId: 'api-coverage',
      providerLabel: 'API 커버리지 매트릭스',
      status:
        (hasSnapshot || hasCache || specCtx.specUrl) &&
        fs.existsSync(hooksDir) &&
        fs.existsSync(pagesDir)
          ? 'ok'
          : 'partial',
      summary:
        hasSnapshot || hasCache || specCtx.specUrl
          ? 'OpenAPI + hooks + screen 교차 분석 가능'
          : 'OpenAPI 스냅샷 없음',
      items: [
        { label: 'frontendRoot', value: frontendRoot },
        {
          label: 'openApiSnapshot',
          value: hasSnapshot ? specCtx.openApiSnapshotPath : 'missing',
        },
        {
          label: 'hooksDir',
          value: fs.existsSync(hooksDir) ? 'found' : 'missing',
        },
        {
          label: 'pagesDir',
          value: fs.existsSync(pagesDir) ? 'found' : 'missing',
        },
      ],
      warnings: warnings.length ? warnings : undefined,
    };
  },

  async generate(ctx, formatIds) {
    const projectName = String(ctx.options.projectName ?? 'Project');
    const frontendRoot = resolveFrontendRoot(ctx.projectRoot, ctx.options);

    const specCtx = resolveSpecLoadContext(ctx.projectRoot, ctx.options);

    try {
      const loaded = await loadOpenApiSpec(specCtx);
      const specSource = formatSpecSourceLabel(loaded.source, specCtx.specUrl);
      const report = analyzeApiCoverage(
        loaded.spec,
        frontendRoot,
        specSource,
      );
      const outputs = [];

      if (formatIds.includes('md')) {
        outputs.push({
          fileName: 'api-coverage.md',
          content: renderApiCoverageMarkdown(projectName, report),
        });
      }

      if (formatIds.includes('html')) {
        outputs.push({
          fileName: 'api-coverage.html',
          content: renderApiCoverageHtml(projectName, report),
        });
      }

      return outputs;
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      const fallback = `# API 커버리지 매트릭스\n\n_OpenAPI 명세를 불러오지 못했습니다._\n\n> ${message}\n`;

      return formatIds.map((formatId) => ({
        fileName:
          formatId === 'html' ? 'api-coverage.html' : 'api-coverage.md',
        content:
          formatId === 'html'
            ? renderApiCoverageHtml(projectName, {
                generatedAt: new Date().toISOString(),
                specSource: 'unavailable',
                specEndpointCount: 0,
                frontendEndpointCount: 0,
                hookCount: 0,
                screenWithApiCount: 0,
                rows: [],
                directScreenBypass: [],
                hookOnlyRows: [],
                summary: {
                  active: 0,
                  dormant: 0,
                  specOnly: 0,
                  frontendOnly: 0,
                  orphanUsage: 0,
                  directBypass: 0,
                  hookOnly: 0,
                },
              })
            : fallback,
      }));
    }
  },
};
