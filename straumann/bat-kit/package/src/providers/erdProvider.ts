import fs from 'fs';
import path from 'path';

import {
  buildErdContext,
  renderErdHtml,
  renderErdMarkdown,
  renderMermaidErd,
  uniqueRelations,
  filterFkRelations,
} from '../erd/erdRenderer.js';
import { parseJavaModels } from '../parsers/javaModelParser.js';
import { requireOptionPath } from '../pathResolver.js';
import { resolveDocumentSchema } from '../schema/schemaResolver.js';
import type { DocProvider } from '../types.js';

function resolveMapperDir(projectRoot: string, options: Record<string, unknown>) {
  const mapperDir = requireOptionPath(
    options,
    'mapperDir',
    'backendDir 또는 providers[erd].options.mapperDir',
  );
  return path.resolve(projectRoot, mapperDir);
}

function resolveModelDir(
  projectRoot: string,
  options: Record<string, unknown>,
): string | undefined {
  const modelDir = options.modelDir;
  if (typeof modelDir !== 'string' || !modelDir.trim()) {
    return undefined;
  }
  return path.resolve(projectRoot, modelDir);
}

export const erdProvider: DocProvider = {
  id: 'erd',
  label: 'ERD',
  description:
    '실제 DB(MariaDB/PostgreSQL) 또는 MyBatis mapper 기반 ERD(Markdown/HTML/Mermaid)를 생성합니다.',
  formats: [
    { id: 'html', label: 'Interactive HTML', fileName: 'erd.html' },
    { id: 'md', label: 'Markdown + Mermaid', fileName: 'erd.md' },
    { id: 'mmd', label: 'Mermaid only', fileName: 'erd.mmd' },
  ],

  async discover(ctx) {
    const mapperDir = resolveMapperDir(ctx.projectRoot, ctx.options);
    const modelDir = resolveModelDir(ctx.projectRoot, ctx.options);

    if (!fs.existsSync(mapperDir)) {
      return {
        providerId: 'erd',
        providerLabel: 'ERD',
        status: 'missing',
        summary: `mapper 디렉터리 없음: ${mapperDir}`,
        items: [],
        warnings: ['doc-generation.config.json 의 mapperDir 을 확인하세요.'],
      };
    }

    const { parsed, schemaSourceLabel, warnings } = await resolveDocumentSchema(
      ctx.projectRoot,
      ctx.options,
    );
    const relationCount = filterFkRelations(uniqueRelations(parsed.relations)).length;

    return {
      providerId: 'erd',
      providerLabel: 'ERD',
      status: parsed.tables.size ? 'ok' : 'partial',
      summary: `${parsed.tables.size} tables · ${relationCount} FK relations`,
      items: [
        { label: 'schemaSource', value: schemaSourceLabel },
        { label: 'mapperDir', value: mapperDir },
        { label: 'modelDir', value: modelDir ?? '(미설정)' },
        { label: 'mapperFiles', value: String(parsed.mapperFiles.length) },
        { label: 'tables', value: [...parsed.tables.keys()].slice(0, 12).join(', ') },
        {
          label: 'outputs',
          value: 'erd.html, erd.md, erd.mmd',
        },
      ],
      warnings:
        warnings ??
        (parsed.tables.size === 0
          ? ['테이블을 찾지 못했습니다.']
          : undefined),
    };
  },

  async generate(ctx, formatIds) {
    const modelDir = resolveModelDir(ctx.projectRoot, ctx.options);
    const projectName = String(ctx.options.projectName ?? 'Project');
    const { parsed, schemaSourceLabel } = await resolveDocumentSchema(
      ctx.projectRoot,
      ctx.options,
    );
    const erdCtx = buildErdContext(parsed, modelDir, projectName, schemaSourceLabel);
    const outputs = [];

    if (formatIds.includes('html')) {
      outputs.push({
        fileName: 'erd.html',
        content: renderErdHtml(erdCtx),
      });
    }

    if (formatIds.includes('md')) {
      outputs.push({
        fileName: 'erd.md',
        content: renderErdMarkdown(erdCtx),
      });
    }

    if (formatIds.includes('mmd')) {
      outputs.push({
        fileName: 'erd.mmd',
        content: renderMermaidErd(
          erdCtx.parsed.tables,
          erdCtx.parsed.relations,
          erdCtx.models,
        ),
      });
    }

    return outputs;
  },
};
