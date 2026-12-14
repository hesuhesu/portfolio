import fs from 'fs';
import path from 'path';

import {
  collectDeployGuideData,
  renderDeployGuideHtml,
  renderDeployGuideMarkdown,
} from '../deploy/renderDeployDocs.js';
import type { DocProvider } from '../types.js';

function resolveWarKitDir(projectRoot: string, options: Record<string, unknown>) {
  const configured = options.warKitDir;
  if (typeof configured === 'string' && configured.trim()) {
    return path.resolve(projectRoot, configured);
  }
  return path.join(projectRoot, 'bat-kit');
}

export const deployProvider: DocProvider = {
  id: 'deploy',
  label: '배포·운영 가이드',
  description: 'bat-kit 설정과 SecurityConfig 를 기반으로 배포 가이드를 생성합니다.',
  formats: [
    { id: 'md', label: 'Markdown', fileName: 'deploy-guide.md' },
    { id: 'html', label: 'HTML', fileName: 'deploy-guide.html' },
  ],

  async discover(ctx) {
    const warKitDir = resolveWarKitDir(ctx.projectRoot, ctx.options);
    const projectConfig = path.join(warKitDir, 'project.config.json');
    const warBat = path.join(warKitDir, 'war.bat');

    const items = [
      { label: 'warKitDir', value: warKitDir },
      {
        label: 'project.config.json',
        value: fs.existsSync(projectConfig) ? 'found' : 'missing',
      },
      {
        label: 'war.bat',
        value: fs.existsSync(warBat) ? 'found' : 'missing',
      },
    ];

    return {
      providerId: 'deploy',
      providerLabel: '배포·운영 가이드',
      status: fs.existsSync(projectConfig) ? 'ok' : 'partial',
      summary: fs.existsSync(projectConfig)
        ? 'bat-kit 설정 발견'
        : 'bat-kit 설정 없음 (기본 가이드만 생성)',
      items,
      warnings: fs.existsSync(projectConfig)
        ? undefined
        : ['bat-kit/project.config.json 이 없어도 기본 배포 안내는 생성됩니다.'],
    };
  },

  async generate(ctx, formatIds) {
    const projectName = String(ctx.options.projectName ?? 'Project');
    const frontendDir = String(ctx.options.frontendDir ?? 'frontend');
    const backendDir = String(ctx.options.backendDir ?? 'backend');
    const warKitDir = resolveWarKitDir(ctx.projectRoot, ctx.options);
    const outputs = [];

    const guideData = collectDeployGuideData({
      projectName,
      projectRoot: ctx.projectRoot,
      frontendDir,
      backendDir,
      warKitDir,
      outDir: path.relative(ctx.projectRoot, ctx.outDir) || '산출물',
    });

    if (formatIds.includes('md')) {
      outputs.push({
        fileName: 'deploy-guide.md',
        content: renderDeployGuideMarkdown(guideData),
      });
    }

    if (formatIds.includes('html')) {
      outputs.push({
        fileName: 'deploy-guide.html',
        content: renderDeployGuideHtml(guideData),
      });
    }

    return outputs;
  },
};
