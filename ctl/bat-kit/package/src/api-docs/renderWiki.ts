import type { OpenAPIV3 } from 'openapi-types';

import {
  collectOperations,
  expandSchemaFields,
  formatSchemaInline,
  getPrimaryResponseSchema,
  getRequestSchema,
  groupOperationsByTag,
  type ApiOperation,
} from './schemaRenderer.js';

function escapeWiki(text: string): string {
  return text.replace(/\|/g, '\\|').replace(/\r?\n/g, ' ');
}

function renderWikiParameters(parameters: OpenAPIV3.ParameterObject[]): string {
  if (!parameters.length) return '_없음_\n\n';

  const lines = [
    '|| 이름 || 위치 || 타입 || 필수 || 설명 ||',
    ...parameters.map((param) => {
      const schema = param.schema as OpenAPIV3.SchemaObject | undefined;
      const type = [schema?.type, schema?.format].filter(Boolean).join(' ') || '-';
      return `| ${escapeWiki(param.name)} | ${param.in} | ${type} | ${param.required ? 'Y' : 'N'} | ${escapeWiki(param.description ?? '')} |`;
    }),
  ];

  return `${lines.join('\n')}\n\n`;
}

function renderWikiSchemaTable(
  spec: OpenAPIV3.Document,
  title: string,
  schema: ReturnType<typeof getRequestSchema>,
): string {
  if (!schema) return '';

  const fields = expandSchemaFields(spec, schema);
  if (!fields.length) {
    return `h4. ${title}\n\n_${formatSchemaInline(spec, schema)}_\n\n`;
  }

  const lines = [
    `h4. ${title}`,
    '',
    '|| 필드 || 타입 || 필수 || 설명 ||',
    ...fields.map(
      (field) =>
        `| ${escapeWiki(field.name)} | ${escapeWiki(field.type)} | ${field.required ? 'Y' : 'N'} | ${escapeWiki(field.description)} |`,
    ),
    '',
  ];

  return `${lines.join('\n')}\n`;
}

function renderWikiOperation(spec: OpenAPIV3.Document, op: ApiOperation): string {
  const lines = [
    `h3. ${op.method} ${op.path}`,
    '',
    `* *요약*: ${op.summary || '-'}`,
  ];

  if (op.description && op.description !== op.summary) {
    lines.push(`* *설명*: ${op.description}`);
  }

  if (op.operationId) {
    lines.push(`* *operationId*: {{${op.operationId}}}`);
  }

  if (op.deprecated) {
    lines.push('* *deprecated*: true');
  }

  lines.push('', 'h4. Parameters', '', renderWikiParameters(op.parameters));

  const requestSchema = getRequestSchema(spec, op.requestBody);
  if (requestSchema) {
    lines.push(renderWikiSchemaTable(spec, 'Request Body', requestSchema));
  }

  const response = getPrimaryResponseSchema(spec, op.responses);
  if (response?.schema) {
    lines.push(
      renderWikiSchemaTable(
        spec,
        `Response (${response.status})`,
        response.schema,
      ),
    );
  }

  return `${lines.join('\n')}\n`;
}

export function renderWikiSpec(spec: OpenAPIV3.Document): string {
  const operations = collectOperations(spec);
  const grouped = groupOperationsByTag(operations);
  const generatedAt = new Date().toISOString();
  const serverUrl = spec.servers?.[0]?.url ?? '-';

  const lines = [
    'h1. KMAC API 명세서',
    '',
    `{info}자동 생성 문서 · ${generatedAt}{info}`,
    '',
    `* *제목*: ${spec.info?.title ?? 'KMAC API'}`,
    `* *버전*: ${spec.info?.version ?? '-'}`,
    `* *서버*: ${serverUrl}`,
    '',
    '----',
    '',
  ];

  grouped.forEach((ops, tag) => {
    lines.push(`h2. ${tag}`, '');
    lines.push('|| Method || Path || Summary ||');
    ops.forEach((op) => {
      lines.push(
        `| ${op.method} | {{${op.path}}} | ${escapeWiki(op.summary || '-')} |`,
      );
    });
    lines.push('');

    ops.forEach((op) => {
      lines.push(renderWikiOperation(spec, op));
    });

    lines.push('----', '');
  });

  return `${lines.join('\n')}\n`;
}
