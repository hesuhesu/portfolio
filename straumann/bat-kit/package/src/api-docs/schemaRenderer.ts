import type { OpenAPIV3 } from 'openapi-types';

import { resolveComponentSchema } from './openApiUtils.js';

type SchemaLike =
  | OpenAPIV3.SchemaObject
  | OpenAPIV3.ReferenceObject
  | undefined
  | null;

const PATH_HTTP_METHODS = [
  'get',
  'put',
  'post',
  'delete',
  'patch',
  'options',
  'head',
  'trace',
] as const;

export type ApiOperation = {
  method: string;
  path: string;
  tag: string;
  summary: string;
  description: string;
  operationId: string;
  deprecated: boolean;
  parameters: OpenAPIV3.ParameterObject[];
  requestBody?: OpenAPIV3.RequestBodyObject;
  responses: OpenAPIV3.ResponsesObject;
};

export function collectOperations(spec: OpenAPIV3.Document): ApiOperation[] {
  const operations: ApiOperation[] = [];

  Object.entries(spec.paths ?? {}).forEach(([url, pathItem]) => {
    if (!pathItem || typeof pathItem !== 'object') return;

    PATH_HTTP_METHODS.forEach((method) => {
      const op = (pathItem as OpenAPIV3.PathItemObject)[method];
      if (!op || typeof op !== 'object' || '$ref' in op) return;

      const pathLevelParams = (pathItem.parameters ?? []).filter(
        (p): p is OpenAPIV3.ParameterObject =>
          typeof p === 'object' && !('$ref' in p),
      );

      const opParams = (op.parameters ?? []).filter(
        (p): p is OpenAPIV3.ParameterObject =>
          typeof p === 'object' && !('$ref' in p),
      );

      operations.push({
        method: method.toUpperCase(),
        path: url,
        tag: op.tags?.[0] ?? '기타',
        summary: op.summary ?? '',
        description: op.description ?? '',
        operationId: op.operationId ?? '',
        deprecated: Boolean(op.deprecated),
        parameters: [...pathLevelParams, ...opParams],
        requestBody: op.requestBody as OpenAPIV3.RequestBodyObject | undefined,
        responses: op.responses ?? {},
      });
    });
  });

  return operations.sort((a, b) => {
    const tagCmp = a.tag.localeCompare(b.tag, 'ko');
    if (tagCmp !== 0) return tagCmp;
    const pathCmp = a.path.localeCompare(b.path);
    if (pathCmp !== 0) return pathCmp;
    return a.method.localeCompare(b.method);
  });
}

export function groupOperationsByTag(
  operations: ApiOperation[],
): Map<string, ApiOperation[]> {
  const map = new Map<string, ApiOperation[]>();

  operations.forEach((op) => {
    const list = map.get(op.tag) ?? [];
    list.push(op);
    map.set(op.tag, list);
  });

  return map;
}

function isReferenceObject(
  schema: SchemaLike,
): schema is OpenAPIV3.ReferenceObject {
  return Boolean(schema && typeof schema === 'object' && '$ref' in schema);
}

function schemaTypeLabel(
  spec: OpenAPIV3.Document,
  schema: OpenAPIV3.SchemaObject,
): string {
  if (schema.type === 'array' && schema.items) {
    return `array<${formatSchemaInline(spec, schema.items)}>`;
  }

  if (schema.enum?.length) {
    const base = schema.type ?? 'string';
    return `${base} (${schema.enum.map((v) => JSON.stringify(v)).join(' | ')})`;
  }

  const parts = [schema.type, schema.format].filter(Boolean);
  return parts.join(' ') || 'object';
}

export function formatSchemaInline(
  spec: OpenAPIV3.Document,
  schema: SchemaLike,
  visited = new Set<string>(),
): string {
  if (!schema) return '-';

  if (isReferenceObject(schema)) {
    const name = schema.$ref.replace('#/components/schemas/', '');
    if (visited.has(name)) return name;
    const resolved = resolveComponentSchema(spec, schema.$ref);
    if (!resolved) return name;
    const nextVisited = new Set(visited);
    nextVisited.add(name);
    return formatSchemaInline(spec, resolved, nextVisited);
  }

  return schemaTypeLabel(spec, schema);
}

export type SchemaFieldRow = {
  name: string;
  type: string;
  required: boolean;
  description: string;
};

export function expandSchemaFields(
  spec: OpenAPIV3.Document,
  schema: SchemaLike,
  prefix = '',
  requiredFields: string[] = [],
  visited = new Set<string>(),
  depth = 0,
): SchemaFieldRow[] {
  if (!schema || depth > 6) return [];

  if (isReferenceObject(schema)) {
    const name = schema.$ref.replace('#/components/schemas/', '');
    if (visited.has(name)) {
      return [
        {
          name: prefix || name,
          type: name,
          required: false,
          description: '(순환 참조)',
        },
      ];
    }

    const resolved = resolveComponentSchema(spec, schema.$ref);
    if (!resolved) {
      return [
        {
          name: prefix || name,
          type: name,
          required: false,
          description: '',
        },
      ];
    }

    const nextVisited = new Set(visited);
    nextVisited.add(name);
    return expandSchemaFields(
      spec,
      resolved,
      prefix,
      resolved.required ?? [],
      nextVisited,
      depth + 1,
    );
  }

  if (schema.type === 'array' && schema.items) {
    const itemLabel = formatSchemaInline(spec, schema.items, visited);
    return [
      {
        name: prefix || 'items',
        type: `array<${itemLabel}>`,
        required: false,
        description: schema.description ?? '',
      },
      ...expandSchemaFields(
        spec,
        schema.items,
        prefix ? `${prefix}[]` : 'items',
        [],
        visited,
        depth + 1,
      ),
    ];
  }

  if (schema.properties) {
    const rows: SchemaFieldRow[] = [];

    Object.entries(schema.properties).forEach(([key, value]) => {
      const fieldName = prefix ? `${prefix}.${key}` : key;
      const isRequired = requiredFields.includes(key);

      if (
        value &&
        typeof value === 'object' &&
        !('$ref' in value) &&
        value.type === 'object' &&
        value.properties
      ) {
        rows.push({
          name: fieldName,
          type: 'object',
          required: isRequired,
          description: value.description ?? '',
        });
        rows.push(
          ...expandSchemaFields(
            spec,
            value,
            fieldName,
            value.required ?? [],
            visited,
            depth + 1,
          ),
        );
        return;
      }

      rows.push({
        name: fieldName,
        type: formatSchemaInline(spec, value, visited),
        required: isRequired,
        description:
          value && typeof value === 'object' && !('$ref' in value)
            ? (value.description ?? '')
            : '',
      });
    });

    return rows;
  }

  return [
    {
      name: prefix || '(root)',
      type: schemaTypeLabel(spec, schema),
      required: false,
      description: schema.description ?? '',
    },
  ];
}

export function getRequestSchema(
  spec: OpenAPIV3.Document,
  requestBody?: OpenAPIV3.RequestBodyObject,
): SchemaLike {
  if (!requestBody?.content) return null;

  const contentTypes = Object.keys(requestBody.content);
  const preferred =
    contentTypes.find((t) => t.includes('json')) ??
    contentTypes.find((t) => t.includes('multipart')) ??
    contentTypes[0];

  if (!preferred) return null;
  return requestBody.content[preferred]?.schema ?? null;
}

export function getPrimaryResponseSchema(
  spec: OpenAPIV3.Document,
  responses: OpenAPIV3.ResponsesObject,
): { status: string; schema: SchemaLike } | null {
  const orderedStatuses = ['200', '201', '202', '204', 'default'];
  const statuses = [
    ...orderedStatuses.filter((s) => s in responses),
    ...Object.keys(responses).filter((s) => !orderedStatuses.includes(s)),
  ];

  for (const status of statuses) {
    const response = responses[status];
    if (!response || typeof response !== 'object' || '$ref' in response) {
      continue;
    }

    const content = response.content;
    if (!content) continue;

    const contentTypes = Object.keys(content);
    const preferred =
      contentTypes.find((t) => t.includes('json')) ?? contentTypes[0];
    if (!preferred) continue;

    return {
      status,
      schema: content[preferred]?.schema ?? null,
    };
  }

  return null;
}
