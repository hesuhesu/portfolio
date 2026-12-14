import fs from 'fs';
import path from 'path';
import type { OpenAPIV3 } from 'openapi-types';
import type { ApiGenDiagnostics } from './diagnostics';
import {
  collectSchemaRefs,
  getSchemaFromContent,
  refNameFromSchemaRef,
  resolveComponentSchema,
} from './schemaUtils';

type EndpointEntry = {
  method: string;
  fullUrl: string;
  parameters: OpenAPIV3.ParameterObject[];
  requestBody?: OpenAPIV3.RequestBodyObject;
  responses?: OpenAPIV3.ResponsesObject;
};

function endpointLabel(method: string, url: string) {
  return `${method.toUpperCase()} ${url}`;
}

function assertResolvableRefs(
  spec: OpenAPIV3.Document,
  schema: unknown,
  diagnostics: ApiGenDiagnostics,
  endpoint: string,
  schemaPath: string,
) {
  for (const ref of collectSchemaRefs(schema)) {
    if (!spec.components?.schemas?.[ref]) {
      diagnostics.error(
        'UNRESOLVED_REF',
        `components.schemas.${ref} 를 찾을 수 없습니다`,
        {
          endpoint,
          schemaPath: `${schemaPath} -> #/components/schemas/${ref}`,
        },
      );
    }
  }
}

function validateParameter(
  spec: OpenAPIV3.Document,
  param: OpenAPIV3.ParameterObject,
  diagnostics: ApiGenDiagnostics,
  endpoint: string,
) {
  const schema = param.schema;
  const content = (param as OpenAPIV3.ParameterObject & { content?: unknown })
    .content;

  if (!schema && !content) {
    diagnostics.error(
      'MISSING_PARAM_SCHEMA',
      `parameter "${param.name}" (${param.in}) 에 schema/content 가 없습니다`,
      { endpoint, schemaPath: `parameters.${param.name}` },
    );
    return;
  }

  if (schema) {
    if (
      typeof schema === 'object' &&
      'type' in schema &&
      schema.type === 'array' &&
      !schema.items
    ) {
      diagnostics.warn(
        'ARRAY_WITHOUT_ITEMS',
        `parameter "${param.name}" array items 가 없습니다`,
        { endpoint, schemaPath: `parameters.${param.name}` },
      );
    }

    assertResolvableRefs(
      spec,
      schema,
      diagnostics,
      endpoint,
      `parameters.${param.name}`,
    );
  }
}

function validateObjectSchema(
  schema: OpenAPIV3.SchemaObject,
  diagnostics: ApiGenDiagnostics,
  endpoint: string,
  schemaPath: string,
) {
  if (schema.type === 'object' && !Array.isArray(schema.required)) {
    diagnostics.warn(
      'MISSING_REQUIRED_ARRAY',
      `object schema에 required 배열이 없습니다 — 필드는 optional 로 생성됩니다`,
      { endpoint, schemaPath },
    );
  }

  if (schema.type === 'array' && !schema.items) {
    diagnostics.warn(
      'ARRAY_WITHOUT_ITEMS',
      `array schema에 items 가 없습니다`,
      { endpoint, schemaPath },
    );
  }

  if (schema.oneOf?.length && !schema.discriminator) {
    diagnostics.warn(
      'UNSUPPORTED_COMPOSITION',
      `oneOf(${schema.oneOf.length})에 discriminator 가 없습니다 — union 으로 단순화됩니다`,
      { endpoint, schemaPath },
    );
  }

  if (schema.anyOf?.length && !schema.discriminator) {
    diagnostics.warn(
      'UNSUPPORTED_COMPOSITION',
      `anyOf(${schema.anyOf.length})에 discriminator 가 없습니다 — union 으로 단순화됩니다`,
      { endpoint, schemaPath },
    );
  }
}

export function validateOpenApiSpec(
  spec: OpenAPIV3.Document,
  fileMap: Record<string, EndpointEntry[]>,
  diagnostics: ApiGenDiagnostics,
) {
  for (const refName of Object.keys(spec.components?.schemas ?? {})) {
    const schema = spec.components?.schemas?.[refName];
    if (!schema || typeof schema !== 'object' || '$ref' in schema) continue;
    validateObjectSchema(
      schema as OpenAPIV3.SchemaObject,
      diagnostics,
      'components.schemas',
      refName,
    );
  }

  Object.values(fileMap).forEach((endpoints) => {
    endpoints.forEach((ep) => {
      const endpoint = endpointLabel(ep.method, ep.fullUrl);

      ep.parameters.forEach((param) => {
        if ('$ref' in param) {
          const ref = String(param.$ref);
          const resolved =
            spec.components?.parameters?.[
              refNameFromSchemaRef(ref).split('/').pop() ?? ''
            ];
          if (!resolved) {
            diagnostics.warn(
              'UNRESOLVED_REF',
              `parameter $ref ${ref} 를 resolve 하지 못했습니다`,
              { endpoint, schemaPath: ref },
            );
          }
          return;
        }

        validateParameter(spec, param, diagnostics, endpoint);
      });

      const reqSchema = getSchemaFromContent(
        ep.requestBody?.content as
          | Record<string, OpenAPIV3.MediaTypeObject>
          | undefined,
        {
          endpoint,
          diagnostics,
          prefer: Object.keys(ep.requestBody?.content ?? {}).some((k) =>
            k.includes('multipart'),
          )
            ? 'multipart'
            : 'json',
        },
      );

      if (reqSchema) {
        assertResolvableRefs(
          spec,
          reqSchema,
          diagnostics,
          endpoint,
          'requestBody',
        );
      }

      const responses = ep.responses ?? {};
      const successStatus = Object.keys(responses).find((code) =>
        code.startsWith('2'),
      );

      if (!successStatus) {
        diagnostics.warn(
          'MISSING_RESPONSE_SCHEMA',
          '2xx response 가 없습니다',
          { endpoint },
        );
        return;
      }

      if (successStatus === '204') return;

      const successResponse = responses[successStatus];
      if (!successResponse || '$ref' in successResponse) return;

      const resSchema = getSchemaFromContent(
        successResponse.content as
          | Record<string, OpenAPIV3.MediaTypeObject>
          | undefined,
        { endpoint, diagnostics, prefer: 'json' },
      );

      if (!resSchema) {
        diagnostics.warn(
          'MISSING_RESPONSE_SCHEMA',
          `${successStatus} response 에 schema 가 없습니다`,
          { endpoint, schemaPath: `responses.${successStatus}` },
        );
        return;
      }

      assertResolvableRefs(
        spec,
        resSchema,
        diagnostics,
        endpoint,
        `responses.${successStatus}`,
      );

      if (
        typeof resSchema === 'object' &&
        '$ref' in resSchema &&
        typeof resSchema.$ref === 'string'
      ) {
        const target = resolveComponentSchema(spec, resSchema.$ref);
        if (target) {
          validateObjectSchema(
            target,
            diagnostics,
            endpoint,
            `responses.${successStatus}`,
          );
        }
      } else if (typeof resSchema === 'object' && !('$ref' in resSchema)) {
        validateObjectSchema(
          resSchema as OpenAPIV3.SchemaObject,
          diagnostics,
          endpoint,
          `responses.${successStatus}`,
        );
      }
    });
  });
}

export function auditGeneratedInterfaces(
  filePaths: string[],
  diagnostics: ApiGenDiagnostics,
) {
  const anyPattern = /:\s*any(\[\])?(?=[;,\s}|])/g;

  filePaths.forEach((filePath) => {
    const code = fs.readFileSync(filePath, 'utf-8');
    const matches = code.match(anyPattern) ?? [];

    if (matches.length) {
      diagnostics.warn(
        'GENERATED_ANY_FOUND',
        `${path.basename(filePath)} 에 any 타입 ${matches.length}건`,
        { schemaPath: filePath },
      );
    }
  });
}
