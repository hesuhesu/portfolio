import type { OpenAPIV3 } from 'openapi-types';
import type { ApiGenDiagnostics } from './diagnostics';

export type RequiredPolicy = 'openapi' | 'strict' | 'all-required';

const JSON_CONTENT_TYPES = ['application/json', 'application/*+json'] as const;

const MULTIPART_CONTENT_TYPES = ['multipart/form-data'] as const;

export function readRequiredPolicy(): RequiredPolicy {
  const raw = process.env.API_GEN_REQUIRED_POLICY?.trim().toLowerCase();
  if (raw === 'all-required' || raw === 'strict' || raw === 'openapi') {
    return raw;
  }
  return 'openapi';
}

export function shouldPreserveDefaults(): boolean {
  const raw = process.env.API_GEN_PRESERVE_DEFAULTS?.trim().toLowerCase();
  if (raw === 'false' || raw === '0' || raw === 'no') return false;
  return true;
}

export function readResponseWrapperMode(): 'auto' | 'result' | 'none' {
  const raw = process.env.API_GEN_RESPONSE_WRAPPER?.trim().toLowerCase();
  if (raw === 'none' || raw === 'result' || raw === 'auto') return raw;
  return 'auto';
}

export function refNameFromSchemaRef(ref: string): string {
  return ref.replace('#/components/schemas/', '');
}

export function resolveComponentSchema(
  spec: OpenAPIV3.Document,
  ref: string,
): OpenAPIV3.SchemaObject | null {
  const name = refNameFromSchemaRef(ref);
  const target = spec.components?.schemas?.[name];
  if (!target || typeof target !== 'object' || '$ref' in target) return null;
  return target as OpenAPIV3.SchemaObject;
}

export function pickPreferredContentType(
  content: Record<string, OpenAPIV3.MediaTypeObject> | undefined,
  options?: {
    prefer?: 'json' | 'multipart';
    endpoint?: string;
    diagnostics?: ApiGenDiagnostics;
  },
): string | null {
  if (!content) return null;

  const keys = Object.keys(content);
  if (!keys.length) return null;

  const preferred =
    options?.prefer === 'multipart'
      ? [...MULTIPART_CONTENT_TYPES, ...JSON_CONTENT_TYPES]
      : [...JSON_CONTENT_TYPES, ...MULTIPART_CONTENT_TYPES];

  const findMatch = (candidates: readonly string[]) =>
    keys.find((key) =>
      candidates.some((candidate) => {
        if (candidate.includes('*')) {
          const prefix = candidate.split('*')[0] ?? candidate;
          return key.startsWith(prefix);
        }
        return key === candidate;
      }),
    );

  const matched = findMatch(preferred);
  if (matched) return matched;

  if (keys.length > 1) {
    options?.diagnostics?.warn(
      'AMBIGUOUS_CONTENT_TYPE',
      `지원 우선순위에 없는 content-type ${keys.join(', ')} — 첫 항목 사용`,
      { endpoint: options.endpoint },
    );
  }

  return keys[0];
}

export function getSchemaFromContent(
  content: Record<string, OpenAPIV3.MediaTypeObject> | undefined,
  options?: {
    prefer?: 'json' | 'multipart';
    endpoint?: string;
    diagnostics?: ApiGenDiagnostics;
  },
): OpenAPIV3.SchemaObject | OpenAPIV3.ReferenceObject | null {
  const contentType = pickPreferredContentType(content, options);
  if (!contentType) return null;
  return content?.[contentType]?.schema ?? null;
}

export function isPropertyRequired(
  schema: OpenAPIV3.SchemaObject,
  key: string,
  policy: RequiredPolicy,
): boolean {
  if (!Array.isArray(schema.required)) {
    if (policy === 'all-required') return true;
    return false;
  }
  return schema.required.includes(key);
}

export function collectSchemaRefs(
  schema: unknown,
  result = new Set<string>(),
): Set<string> {
  if (!schema || typeof schema !== 'object') return result;

  const obj = schema as Record<string, unknown>;

  if (typeof obj.$ref === 'string') {
    result.add(refNameFromSchemaRef(obj.$ref));
  }

  if (obj.items) collectSchemaRefs(obj.items, result);

  if (Array.isArray(obj.allOf)) {
    obj.allOf.forEach((part) => collectSchemaRefs(part, result));
  }
  if (Array.isArray(obj.oneOf)) {
    obj.oneOf.forEach((part) => collectSchemaRefs(part, result));
  }
  if (Array.isArray(obj.anyOf)) {
    obj.anyOf.forEach((part) => collectSchemaRefs(part, result));
  }

  if (obj.properties && typeof obj.properties === 'object') {
    Object.values(obj.properties).forEach((prop) =>
      collectSchemaRefs(prop, result),
    );
  }

  return result;
}

export function escapeSingleQuotes(value: string) {
  return value.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
}

export function toEnabledAccessor(paramName: string) {
  const isValidIdentifier = /^[A-Za-z_$][A-Za-z0-9_$]*$/.test(paramName);
  return isValidIdentifier
    ? `data?.${paramName}`
    : `data?.['${escapeSingleQuotes(paramName)}']`;
}
