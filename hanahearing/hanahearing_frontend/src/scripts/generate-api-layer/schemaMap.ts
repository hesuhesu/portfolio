// utils/schemaMap.ts

import { buildApiFunctionName, buildInterfaceName } from './naming';

export function buildPathMap(spec: any) {
  const map: Record<string, any> = {};

  Object.entries(spec.paths || {}).forEach(([url, methods]: any) => {
    Object.entries(methods).forEach(([method, op]: any) => {
      const key = `${method.toUpperCase()} ${url}`;

      map[key] = {
        method,
        url,
        summary: op.summary || '',
        description: op.description || '',
        tag: op.tags?.[0] || '기타',
        apiName: buildApiFunctionName(method, url),
      };
    });
  });

  return map;
}

export function buildSchemaUsageMap(spec: any) {
  const map: Record<string, any[]> = {};

  Object.entries(spec.paths || {}).forEach(([url, methods]: any) => {
    Object.entries(methods).forEach(([method, op]: any) => {
      const apiName = buildApiFunctionName(method, url);
      const baseName = buildInterfaceName(method, url);
      const reqName = `${baseName}ApiForm`;
      const resName = `${baseName}Form`;

      const summary = op.summary || '';
      const description = op.description || '';

      const tag = op.tags?.[0] || '기타';

      const push = (ref: string, type: 'req' | 'res') => {
        if (!map[ref]) map[ref] = [];

        const exists = map[ref].some(
          (item) =>
            item.method === method &&
            item.url === url &&
            item.interfaceName === (type === 'req' ? reqName : resName),
        );

        if (exists) return;

        map[ref].push({
          apiName,
          method,
          url,
          interfaceName: type === 'req' ? reqName : resName,
          summary,
          description,
          tag,
        });
      };

      // ✅ requestBody
      const reqSchema = op.requestBody?.content?.['application/json']?.schema;

      collectRefs(reqSchema).forEach((ref) => push(ref, 'req'));

      // ✅ responses
      const responses = op.responses || {};

      Object.values(responses).forEach((res: any) => {
        const contents = res?.content || {};

        Object.values(contents).forEach((content: any) => {
          const schema = content?.schema;

          collectRefs(schema).forEach((ref) => push(ref, 'res'));
        });
      });
    });
  });

  return map;
}
function collectRefs(schema: any, result = new Set<string>()) {
  if (!schema || typeof schema !== 'object') return result;

  // ✅ $ref 수집 (return 금지)
  if (schema.$ref) {
    result.add(schema.$ref.replace('#/components/schemas/', ''));
  }

  // ✅ 배열
  if (schema.items) {
    collectRefs(schema.items, result);
  }

  // ✅ 조합 타입
  if (schema.allOf) {
    schema.allOf.forEach((s: any) => collectRefs(s, result));
  }

  if (schema.oneOf) {
    schema.oneOf.forEach((s: any) => collectRefs(s, result));
  }

  // ✅ properties (type 체크 없이)
  if (schema.properties) {
    Object.values(schema.properties).forEach((v: any) =>
      collectRefs(v, result),
    );
  }

  // ✅ 추가: 모든 값 순회 (중요)
  Object.values(schema).forEach((v: any) => {
    if (typeof v === 'object') {
      collectRefs(v, result);
    }
  });

  return result;
}
