import type { OpenAPIV3 } from 'openapi-types';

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
