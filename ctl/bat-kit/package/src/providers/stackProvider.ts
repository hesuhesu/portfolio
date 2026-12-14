import fs from 'fs';
import path from 'path';

import {
  parseBackendStack,
  parseFrontendStack,
} from '../parsers/stackParser.js';
import { requireOptionPath } from '../pathResolver.js';
import { renderStackHtml } from '../stack/renderStackHtml.js';
import type { DocProvider } from '../types.js';

function resolveDir(
  projectRoot: string,
  options: Record<string, unknown>,
  key: 'frontendDir' | 'backendDir',
): string | null {
  const configured = options[key];
  if (typeof configured === 'string' && configured.trim()) {
    const resolved = path.resolve(projectRoot, configured);
    return fs.existsSync(resolved) ? resolved : null;
  }

  if (key === 'frontendDir') {
    return path.resolve(
      projectRoot,
      requireOptionPath(options, 'frontendDir', 'frontendDir'),
    );
  }

  const backendDir = options.backendDir;
  if (typeof backendDir === 'string' && backendDir.trim()) {
    return path.resolve(projectRoot, backendDir);
  }

  return null;
}

export const stackProvider: DocProvider = {
  id: 'stack',
  label: '기술 스택 명세서',
  description:
    '프론트엔드 package.json · 백엔드 pom.xml 의 의존성·버전 정보를 정리합니다.',
  formats: [{ id: 'html', label: 'HTML', fileName: 'stack-spec.html' }],

  async discover(ctx) {
    const frontendRoot = resolveDir(ctx.projectRoot, ctx.options, 'frontendDir');
    const backendRoot = resolveDir(ctx.projectRoot, ctx.options, 'backendDir');
    const frontend = frontendRoot ? parseFrontendStack(frontendRoot) : null;
    const backend = backendRoot ? parseBackendStack(backendRoot) : null;

    return {
      providerId: 'stack',
      providerLabel: '기술 스택 명세서',
      status: frontend || backend ? 'ok' : 'missing',
      summary: [
        frontend ? `frontend ${frontend.dependencies.length + frontend.devDependencies.length} packages` : 'frontend missing',
        backend ? `backend ${backend.dependencies.length} deps` : 'backend missing',
      ].join(' · '),
      items: [
        {
          label: 'frontend',
          value: frontend?.name ?? 'missing',
        },
        {
          label: 'backend',
          value: backend?.artifactId ?? 'missing',
        },
      ],
    };
  },

  async generate(ctx, formatIds) {
    const projectName = String(ctx.options.projectName ?? 'Project');
    const frontendRoot = resolveDir(ctx.projectRoot, ctx.options, 'frontendDir');
    const backendRoot = resolveDir(ctx.projectRoot, ctx.options, 'backendDir');
    const frontend = frontendRoot ? parseFrontendStack(frontendRoot) : null;
    const backend = backendRoot ? parseBackendStack(backendRoot) : null;
    const outputs = [];

    if (formatIds.includes('html')) {
      outputs.push({
        fileName: 'stack-spec.html',
        content: renderStackHtml(projectName, frontend, backend),
      });
    }

    return outputs;
  },
};
