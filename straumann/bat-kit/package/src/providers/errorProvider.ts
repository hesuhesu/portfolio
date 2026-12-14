import fs from 'fs';
import path from 'path';

import {
  renderErrorCodesHtml,
  renderErrorCodesMarkdown,
} from '../error/renderErrorDocs.js';
import {
  findErrorEnumFile,
  parseExceptionEnumFile,
} from '../parsers/exceptionEnumParser.js';
import type { DocProvider } from '../types.js';

function resolveExceptionEnumPath(
  projectRoot: string,
  options: Record<string, unknown>,
): string | null {
  const configured = options.exceptionEnumPath;
  if (typeof configured === 'string' && configured.trim()) {
    const resolved = path.isAbsolute(configured)
      ? configured
      : path.resolve(projectRoot, configured);
    if (fs.existsSync(resolved) && parseExceptionEnumFile(resolved).length) {
      return resolved;
    }
  }

  const backendDir = options.backendDir;
  if (typeof backendDir === 'string' && backendDir.trim()) {
    return findErrorEnumFile(path.resolve(projectRoot, backendDir));
  }

  return null;
}

export const errorProvider: DocProvider = {
  id: 'error',
  label: '에러 코드 정의서',
  description:
    '백엔드 에러 enum(ExceptionEnum, ClientErrorMessage 등)을 파싱해 에러 코드 정의서를 생성합니다.',
  formats: [
    { id: 'md', label: 'Markdown', fileName: 'error-codes.md' },
    { id: 'html', label: 'Interactive HTML', fileName: 'error-codes.html' },
  ],

  async discover(ctx) {
    const enumPath = resolveExceptionEnumPath(ctx.projectRoot, ctx.options);
    if (!enumPath) {
      return {
        providerId: 'error',
        providerLabel: '에러 코드 정의서',
        status: 'missing',
        summary: '에러 enum 파일을 찾지 못했습니다.',
        items: [],
        warnings: [
          'backendDir 기준으로 ExceptionEnum / ClientErrorMessage 등을 자동 탐색합니다.',
        ],
      };
    }

    const entries = parseExceptionEnumFile(enumPath);
    return {
      providerId: 'error',
      providerLabel: '에러 코드 정의서',
      status: entries.length ? 'ok' : 'partial',
      summary: `${entries.length} error codes`,
      items: [
        { label: 'source', value: enumPath },
        { label: 'codes', value: entries.map((entry) => entry.code).join(', ') },
      ],
      warnings: entries.length ? undefined : ['에러 코드 항목을 파싱하지 못했습니다.'],
    };
  },

  async generate(ctx, formatIds) {
    const projectName = String(ctx.options.projectName ?? 'Project');
    const enumPath = resolveExceptionEnumPath(ctx.projectRoot, ctx.options);

    if (!enumPath) {
      const message = '# 에러 코드 정의서\n\n_ExceptionEnum.java 를 찾지 못했습니다._\n';
      return formatIds.map((formatId) => ({
        fileName: formatId === 'html' ? 'error-codes.html' : 'error-codes.md',
        content:
          formatId === 'html'
            ? renderErrorCodesHtml(projectName, [], '(없음)')
            : message,
      }));
    }

    const entries = parseExceptionEnumFile(enumPath);
    const relativeSource = path
      .relative(ctx.projectRoot, enumPath)
      .replace(/\\/g, '/');
    const outputs = [];

    if (formatIds.includes('md')) {
      outputs.push({
        fileName: 'error-codes.md',
        content: renderErrorCodesMarkdown(projectName, entries, relativeSource),
      });
    }

    if (formatIds.includes('html')) {
      outputs.push({
        fileName: 'error-codes.html',
        content: renderErrorCodesHtml(projectName, entries, relativeSource),
      });
    }

    return outputs;
  },
};
