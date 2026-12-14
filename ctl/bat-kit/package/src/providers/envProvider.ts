import path from 'path';

import {
  renderEnvSpecHtml,
  renderEnvSpecMarkdown,
} from '../env/renderEnvDocs.js';
import { parseEnvFiles } from '../parsers/envParser.js';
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

export const envProvider: DocProvider = {
  id: 'env',
  label: '환경변수 정의서',
  description: '프론트엔드 .env 파일을 수집해 환경변수 정의서를 생성합니다.',
  formats: [
    { id: 'md', label: 'Markdown', fileName: 'env-spec.md' },
    { id: 'html', label: 'HTML', fileName: 'env-spec.html' },
  ],

  async discover(ctx) {
    const frontendRoot = resolveFrontendRoot(ctx.projectRoot, ctx.options);
    const snapshots = parseEnvFiles(frontendRoot);

    return {
      providerId: 'env',
      providerLabel: '환경변수 정의서',
      status: snapshots.length ? 'ok' : 'partial',
      summary: `${snapshots.length} env files`,
      items: snapshots.map((snapshot) => ({
        label: snapshot.fileName,
        value: String(snapshot.entries.length),
        meta: 'variables',
      })),
      warnings: snapshots.length
        ? undefined
        : [`${frontendRoot} 에 .env/.env.dev 등 파일이 없습니다.`],
    };
  },

  async generate(ctx, formatIds) {
    const projectName = String(ctx.options.projectName ?? 'Project');
    const frontendRoot = resolveFrontendRoot(ctx.projectRoot, ctx.options);
    const snapshots = parseEnvFiles(frontendRoot);
    const outputs = [];

    if (formatIds.includes('md')) {
      outputs.push({
        fileName: 'env-spec.md',
        content: renderEnvSpecMarkdown(projectName, snapshots),
      });
    }

    if (formatIds.includes('html')) {
      outputs.push({
        fileName: 'env-spec.html',
        content: renderEnvSpecHtml(projectName, snapshots),
      });
    }

    return outputs;
  },
};
