import type { OpenAPIV3 } from 'openapi-types';

import {
  collectOperations,
  expandSchemaFields,
  getPrimaryResponseSchema,
  getRequestSchema,
  groupOperationsByTag,
  type ApiOperation,
} from './schemaRenderer.js';

function escapeMd(text: string): string {
  return text.replace(/\|/g, '\\|').replace(/\r?\n/g, '<br>');
}

function renderParameterTable(parameters: OpenAPIV3.ParameterObject[]): string {
  if (!parameters.length) return '_없음_\n';

  const lines = [
    '| 이름 | 위치 | 타입 | 필수 | 설명 |',
    '| --- | --- | --- | --- | --- |',
  ];

  parameters.forEach((param) => {
    const schema = param.schema as OpenAPIV3.SchemaObject | undefined;
    const type = [schema?.type, schema?.format].filter(Boolean).join(' ') || '-';
    lines.push(
      `| ${escapeMd(param.name)} | ${param.in} | ${type} | ${param.required ? 'Y' : 'N'} | ${escapeMd(param.description ?? '')} |`,
    );
  });

  return `${lines.join('\n')}\n`;
}

function renderSchemaSection(
  spec: OpenAPIV3.Document,
  title: string,
  schema: ReturnType<typeof getRequestSchema>,
): string {
  if (!schema) return '';

  const fields = expandSchemaFields(spec, schema);
  if (!fields.length) return '';

  const lines = [
    `#### ${title}`,
    '',
    '| 필드 | 타입 | 필수 | 설명 |',
    '| --- | --- | --- | --- |',
  ];

  fields.forEach((field) => {
    lines.push(
      `| ${escapeMd(field.name)} | ${escapeMd(field.type)} | ${field.required ? 'Y' : 'N'} | ${escapeMd(field.description)} |`,
    );
  });

  return `${lines.join('\n')}\n\n`;
}

function renderOperation(spec: OpenAPIV3.Document, op: ApiOperation): string {
  const lines = [
    `### ${op.method} ${op.path}`,
    '',
    `- **요약**: ${op.summary || '-'}`,
  ];

  if (op.description && op.description !== op.summary) {
    lines.push(`- **설명**: ${op.description}`);
  }

  if (op.operationId) {
    lines.push(`- **operationId**: \`${op.operationId}\``);
  }

  if (op.deprecated) {
    lines.push('- **deprecated**: true');
  }

  lines.push('', '#### Parameters', '', renderParameterTable(op.parameters));

  const requestSchema = getRequestSchema(spec, op.requestBody);
  if (requestSchema) {
    lines.push(renderSchemaSection(spec, 'Request Body', requestSchema));
  }

  const response = getPrimaryResponseSchema(spec, op.responses);
  if (response?.schema) {
    lines.push(
      renderSchemaSection(
        spec,
        `Response (${response.status})`,
        response.schema,
      ),
    );
  }

  return `${lines.join('\n')}\n`;
}

export function renderMarkdownSpec(spec: OpenAPIV3.Document): string {
  const operations = collectOperations(spec);
  const grouped = groupOperationsByTag(operations);
  const generatedAt = new Date().toISOString();
  const serverUrl = spec.servers?.[0]?.url ?? '-';

  const lines = [
    '# KMAC API 명세서',
    '',
    `> 자동 생성 문서 · ${generatedAt}`,
    '',
    `- **제목**: ${spec.info?.title ?? 'KMAC API'}`,
    `- **버전**: ${spec.info?.version ?? '-'}`,
    `- **서버**: ${serverUrl}`,
    '',
    '## 목차',
    '',
  ];

  Array.from(grouped.keys()).forEach((tag) => {
    const anchor = encodeURIComponent(tag.replace(/\s+/g, '-'));
    lines.push(`- [${tag}](#${anchor})`);
  });

  lines.push('', '---', '');

  grouped.forEach((ops, tag) => {
    lines.push(`## ${tag}`, '');
    lines.push('| Method | Path | Summary |');
    lines.push('| --- | --- | --- |');

    ops.forEach((op) => {
      lines.push(
        `| ${op.method} | \`${op.path}\` | ${escapeMd(op.summary || '-')} |`,
      );
    });

    lines.push('');

    ops.forEach((op) => {
      lines.push(renderOperation(spec, op));
    });
  });

  return `${lines.join('\n')}\n`;
}
