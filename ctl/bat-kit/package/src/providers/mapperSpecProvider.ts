/**
 * @file MyBatis 쿼리 명세 provider
 * @description mapper XML statement 단위 명세 문서 생성
 */
import fs from 'fs';
import path from 'path';

import {
  renderMapperSpecHtml,
  renderMapperSpecMarkdown,
} from '../mapper/renderMapperSpecDocs.js';
import { parseMapperStatements } from '../parsers/mapperStatementParser.js';
import { requireOptionPath } from '../pathResolver.js';
import type { DocProvider } from '../types.js';

function resolveMapperDir(
  projectRoot: string,
  options: Record<string, unknown>,
): string {
  const mapperDir = requireOptionPath(
    options,
    'mapperDir',
    'backendDir 또는 providers[mapper-spec].options.mapperDir',
  );
  return path.resolve(projectRoot, mapperDir);
}

export const mapperSpecProvider: DocProvider = {
  id: 'mapper-spec',
  label: 'MyBatis 쿼리 명세서',
  description:
    'mapper XML에서 namespace·statement id·SQL 유형·물리 테이블·CTE 별칭을 정리합니다.',
  formats: [
    { id: 'md', label: 'Markdown', fileName: 'mapper-spec.md' },
    { id: 'html', label: 'Interactive HTML', fileName: 'mapper-spec.html' },
  ],

  async discover(ctx) {
    const mapperDir = resolveMapperDir(ctx.projectRoot, ctx.options);

    if (!fs.existsSync(mapperDir)) {
      return {
        providerId: 'mapper-spec',
        providerLabel: 'MyBatis 쿼리 명세서',
        status: 'missing',
        summary: `mapper 디렉터리 없음: ${mapperDir}`,
        items: [],
        warnings: ['doc-generation.config.json 의 mapperDir 을 확인하세요.'],
      };
    }

    const parsed = parseMapperStatements(mapperDir);

    return {
      providerId: 'mapper-spec',
      providerLabel: 'MyBatis 쿼리 명세서',
      status: parsed.statements.length ? 'ok' : 'partial',
      summary: `${parsed.mapperFiles.length} mapper files · ${parsed.statements.length} statements`,
      items: [
        { label: 'mapperDir', value: mapperDir },
        { label: 'mapperFiles', value: String(parsed.mapperFiles.length) },
        { label: 'statements', value: String(parsed.statements.length) },
        {
          label: 'outputs',
          value: 'mapper-spec.md, mapper-spec.html',
        },
      ],
      warnings:
        parsed.statements.length === 0
          ? ['mapper XML 에서 statement 를 찾지 못했습니다.']
          : undefined,
    };
  },

  async generate(ctx, formatIds) {
    const mapperDir = resolveMapperDir(ctx.projectRoot, ctx.options);
    const projectName = String(ctx.options.projectName ?? 'Project');
    const parsed = parseMapperStatements(mapperDir);
    const outputs = [];

    if (formatIds.includes('md')) {
      outputs.push({
        fileName: 'mapper-spec.md',
        content: renderMapperSpecMarkdown(projectName, parsed.statements),
      });
    }

    if (formatIds.includes('html')) {
      outputs.push({
        fileName: 'mapper-spec.html',
        content: renderMapperSpecHtml(projectName, parsed.statements),
      });
    }

    return outputs;
  },
};
