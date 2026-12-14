import dotenv from 'dotenv';
import fs from 'fs';
import { OpenAPIV3 } from 'openapi-types';
import path from 'path';
import { fileURLToPath } from 'url';
import {
  buildApiFunctionName,
  buildInterfaceName,
  capitalize,
} from './generate-api-layer/naming';

dotenv.config();

// npm install dotenv
// npm install -D @types/dotenv
// npm i -D @types/node
// npm install -D @openapitools/openapi-generator-cli
// npm install -D tsx
// npm install --save-dev @types/qs
// npm i openapi-types

let globalSpec: OpenAPIV3.Document;

const pendingInterfaces: string[] = [];

const createdInterfaces = new Set<string>();

const METHOD_ORDER = ['get', 'post', 'patch', 'delete'];

// Todo: 실제 API 명세 URL로 변경
const SPEC_URL = process.env.SPEC_URL as string;

if (!SPEC_URL) {
  throw new Error('SPEC_URL 환경변수가 설정되지 않았습니다.');
}

const CURRENT = './src/apis/current-api.json';

// GET 요청이 BLOB 응답인 경우 handleBlob으로 감싸서 반환하도록 엔드 포인트 추가
const BLOB_ENDPOINTS = [
  { method: 'get', url: '/api/straumann/manual' },
  { method: 'post', url: '/api/straumann/export' },
];

// ⭐ query object 강제 wrapping endpoint -> req 가 있는 query 인데 인식하지 못하는 경우가 있어 생성

// GET 요청 검수용 파일 생성
function ensureBlobUtil() {
  const __filename = fileURLToPath(import.meta.url);
  const __dirname = path.dirname(__filename);

  const utilDir = path.resolve(__dirname, '../apis/util');
  const utilPath = path.join(utilDir, 'blob.ts');

  // ⭐ util 폴더 먼저 생성
  fs.mkdirSync(utilDir, { recursive: true });

  if (fs.existsSync(utilPath)) return;

  fs.writeFileSync(
    utilPath,
    `
export async function handleBlob(res: any): Promise<Blob> {
  const contentType = res.headers?.['content-type'];

  if (contentType?.includes('application/json')) {
    const text = await res.data.text();
    throw JSON.parse(text);
  }

  return res.data;
}
`,
  );
}

const visitedRefs = new Set<string>();

async function main() {
  ensureBlobUtil();

  const res = await fetch(SPEC_URL);

  if (!res.ok) {
    throw new Error(`Failed to fetch spec: ${res.status}`);
  }

  const spec = await res.json();
  globalSpec = spec;

  // ⭐ 추가 (여기)
  fs.writeFileSync(CURRENT, JSON.stringify(spec, null, 2));

  console.log('✅ current-api.json 생성 완료');

  const fileMap: Record<string, any[]> = {};

  const orderedPaths = Object.keys(spec.paths);

  orderedPaths.forEach((url) => {
    const methods = spec.paths[url];

    Object.keys(methods).forEach((method) => {
      const op = methods[method];

      if (!url.startsWith('/api/')) return;

      const rawTag = op.tags?.[0] ?? 'default';
      const tag = normalizeTag(rawTag);

      if (!fileMap[tag]) fileMap[tag] = [];

      fileMap[tag].push({
        method,
        fullUrl: url,
        description: op.summary ?? '',
        parameters: op.parameters ?? [],
        requestBody: op.requestBody,
        responses: op.responses,
      });
    });
  });

  const orderedTags: string[] = [];

  orderedPaths.forEach((url) => {
    const methods = spec.paths[url];

    Object.values(methods).forEach((op: any) => {
      const tag = normalizeTag(op.tags?.[0] ?? 'default');

      if (!orderedTags.includes(tag)) {
        orderedTags.push(tag);
      }
    });
  });
  orderedTags.forEach((tag) => {
    const endpoints = fileMap[tag];

    if (!endpoints) return;

    const sortedEndpoints = endpoints.sort((a, b) => {
      // 1️⃣ URL 기준 정렬
      if (a.fullUrl !== b.fullUrl) {
        return a.fullUrl.localeCompare(b.fullUrl);
      }

      // 2️⃣ method 순서 정렬
      return METHOD_ORDER.indexOf(a.method) - METHOD_ORDER.indexOf(b.method);
    });

    generateCategoryFile(tag, sortedEndpoints);
    generateHookFiles(tag, endpoints);
    generateMockHandlers(tag, endpoints);

    const allTags = Object.keys(fileMap);
    generateMockWorker(allTags);
  });

  console.log('API / interface generated');
}

function normalizeTag(tag: string) {
  return tag
    .replace(/[\/\\]/g, '')
    .replace(/\s+/g, '')
    .replace(/API/gi, '')
    .trim();
}
function extractResultSchema(schema: any) {
  if (!schema) return null;

  if (schema.$ref) {
    const ref = schema.$ref.replace('#/components/schemas/', '');
    const target = globalSpec.components?.schemas?.[ref];
    return extractResultSchema(target);
  }

  const resultProp = schema.properties?.result;

  if (!resultProp) return schema;

  if (resultProp.$ref) {
    const ref = resultProp.$ref.replace('#/components/schemas/', '');
    return globalSpec.components?.schemas?.[ref];
  }

  // ⭐ 배열인 경우도 내려가서 처리
  if (resultProp.type === 'array') {
    if (resultProp.items?.$ref) {
      const ref = resultProp.items.$ref.replace('#/components/schemas/', '');
      return { type: 'array', items: globalSpec.components?.schemas?.[ref] };
    }
    return resultProp;
  }

  return resultProp;
}
function shouldUseBlob(method: string, url: string) {
  return BLOB_ENDPOINTS.some((v) => v.method === method && v.url === url);
}
function isMultipartRequest(requestBody: any) {
  const content = requestBody?.content;
  if (!content) return false;

  return Object.keys(content).some((type) =>
    type.includes('multipart/form-data'),
  );
}

function resolveRootSchema(schema: any, name: string, ctx: TypeContext) {
  if (!schema) {
    return { isArrayRoot: false, body: '' };
  }

  if (schema.type === 'array') {
    const itemType = resolveArrayType(schema, name, 'Item', new Set(), 0, ctx);

    return {
      isArrayRoot: true,
      typeDef: `export type ${name} = ${itemType};`,
    };
  }

  return {
    isArrayRoot: false,
    body: resolveSchema(schema, name, new Set(), 0, ctx),
  };
}

function getRequestSchema(requestBody: any) {
  const content = requestBody?.content;
  if (!content) return null;

  // ⭐ 모든 content-type 대응
  const firstType = Object.keys(content)[0];
  return content[firstType]?.schema;
}

// =============================
// 🔹 [DEFAULT & MOCK GENERATOR]
// =============================

// default 값 생성 함수
function buildDefaultValue(prop: any) {
  // ⭐ file / binary 최우선 처리
  if (prop.format === 'binary' || prop.type === 'file') return 'null';

  if (prop.type === 'array') return '[]';
  if (prop.type === 'integer' || prop.type === 'number') return 'null';
  if (prop.type === 'boolean') return 'false';
  if (prop.type === 'string') return "''";
  return 'null';
}
function buildDefaultObject(schema: any): string {
  if (!schema) return 'null';

  if (schema.$ref) {
    const ref = schema.$ref.replace('#/components/schemas/', '');
    const target = globalSpec.components?.schemas?.[ref];
    return buildDefaultObject(target);
  }

  if (schema.type === 'array') {
    return '[]';
  }

  if (schema.type !== 'object') return buildDefaultValue(schema);

  const props = schema.properties || {};

  // ✅ 추가: 빈 object 처리
  if (Object.keys(props).length === 0) {
    return '{}';
  }

  const body = Object.entries(props).map(([k, v]: any) => {
    return `${k}: ${buildDefaultValue(v)}`;
  });
  return `{\n${body.map((v) => '  ' + v).join(',\n')}\n}`;
}

// Mock 생성
function generateMockValue(schema: any, stack = new Set<string>()): any {
  if (!schema) return null;

  // $ref 처리
  if (schema.$ref) {
    const ref = schema.$ref.replace('#/components/schemas/', '');
    if (stack.has(ref)) return {}; // 순환 발견 시 빈 객체 반환
    stack.add(ref);

    const target = globalSpec.components?.schemas?.[ref];
    const result = generateMockValue(target, stack);
    stack.delete(ref); // 재귀 종료 후 stack에서 제거
    return result;
  }

  // 타입별 처리
  if (schema.type === 'string') return 'mock';
  if (schema.type === 'number' || schema.type === 'integer') return 0;
  if (schema.type === 'boolean') return true;
  if (schema.type === 'array') return [generateMockValue(schema.items, stack)];
  if (schema.type === 'object') {
    const obj: any = {};
    Object.entries(schema.properties || {}).forEach(([key, val]: any) => {
      obj[key] = generateMockValue(val, stack);
    });
    return obj;
  }

  return null;
}

function generateMockHandlers(tag: string, endpoints: any[]) {
  const safeName = sanitizeFileName(tag);

  const mockDir = './src/test/mocks';
  const dataDir = `${mockDir}/data`;
  const handlerDir = `${mockDir}/handlers`;

  fs.mkdirSync(dataDir, { recursive: true });
  fs.mkdirSync(handlerDir, { recursive: true });

  let handlers: string[] = [];

  endpoints.forEach((ep) => {
    const method = ep.method.toLowerCase();
    const url = ep.fullUrl;

    const responses = ep.responses ?? {};
    const successStatus = Object.keys(responses).find((code) =>
      code.startsWith('2'),
    );

    // ✅ v2 대응
    const resSchema =
      successStatus !== undefined
        ? responses[successStatus]?.content?.['application/json']?.schema
        : null;

    const resultSchema = extractResultSchema(resSchema);
    const mockData = generateMockValue(resultSchema);

    const fileName = `${method}-${sanitizeFileName(url)}.json`;
    const filePath = `${dataDir}/${fileName}`;

    fs.writeFileSync(filePath, JSON.stringify(mockData, null, 2));

    handlers.push(`
  http.${method}('${url}', () => {
    return HttpResponse.json(
      require('../data/${fileName}'),
      { status: 200 }
    );
  })
`);
  });

  const finalCode = `
import { http, HttpResponse } from 'msw';

export const ${safeName}Handlers = [
${handlers.join(',')}
];
`;

  fs.writeFileSync(`${handlerDir}/${safeName}.ts`, finalCode);
}
function generateMockWorker(tags: string[]) {
  const mockDir = './src/test/mocks';
  const handlerDir = `${mockDir}/handlers`;

  fs.mkdirSync(mockDir, { recursive: true });

  const importLines: string[] = [];
  const spreadLines: string[] = [];

  tags.forEach((tag) => {
    const safeName = sanitizeFileName(tag);
    const varName = `${safeName}Handlers`;

    importLines.push(`import { ${varName} } from './handlers/${safeName}';`);

    spreadLines.push(`...${varName}`);
  });

  const code = `
import { setupWorker } from 'msw/browser';
${importLines.join('\n')}

export const worker = setupWorker(
  ${spreadLines.join(',\n  ')}
);

// 실행 함수 (편하게 쓰라고 추가)
export function startMockWorker() {
  return worker.start({
    onUnhandledRequest: 'bypass',
  });
}
`;

  fs.writeFileSync(`${mockDir}/worker.ts`, code);
}

// 실제 사용 시 아래 경로에 /test 빼기
function generateCategoryFile(tag: string, endpoints: any[]) {
  let needQs = false;

  pendingInterfaces.length = 0;
  visitedRefs.clear();
  createdInterfaces.clear();

  const safeName = sanitizeFileName(tag);
  const apiFile = `./src/test/apis/${safeName}.ts`;
  const interfaceFile = `./src/test/interfaces/${safeName}.ts`;
  fs.mkdirSync('./src/test/apis', { recursive: true });
  fs.mkdirSync('./src/test/interfaces', { recursive: true });

  let apiCode = `
import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';
import { handleBlob } from './util/blob';
`;

  let interfaceCode = ``;
  const importTypes: string[] = [];

  endpoints.forEach((ep) => {
    const fnName = buildApiFunctionName(ep.method, ep.fullUrl);
    const baseName = buildInterfaceName(ep.method, ep.fullUrl);

    const reqName = `${baseName}ApiForm`;
    const resName = `${baseName}Form`;

    importTypes.push(reqName);

    const pathParams = ep.parameters.filter((p: any) => p.in === 'path');
    const queryParams = ep.parameters.filter((p: any) => p.in === 'query');

    // ⭐ 배열 query 존재하면 qs 필요
    if (
      ['get', 'delete'].includes(ep.method) &&
      queryParams.some((p: any) => p.schema?.type === 'array')
    ) {
      needQs = true;
    }

    const isBlob = shouldUseBlob(ep.method, ep.fullUrl);

    const isMultipart = isMultipartRequest(ep.requestBody);

    const reqSchema = isMultipart
      ? ep.requestBody?.content?.['multipart/form-data']?.schema
      : getRequestSchema(ep.requestBody);
    const responses = ep.responses ?? {};

    const successStatus = Object.keys(responses).find((code) =>
      code.startsWith('2'),
    );

    const resSchema =
      successStatus !== undefined
        ? responses[successStatus]?.content?.['application/json']?.schema
        : null;

    const reqBody = resolveRootSchema(reqSchema, reqName, 'request');

    const resultSchema = extractResultSchema(resSchema) ?? resSchema;
    const resBody = resolveSchema(
      resultSchema,
      resName,
      new Set(),
      0,
      'response',
    );

    const hasRequestBody = !!reqSchema;

    const useBody =
      ['post', 'put', 'patch', 'delete'].includes(ep.method) && hasRequestBody;

    const queryFieldLines = queryParams
      .map((p: any) => {
        if (!p.schema) return '';

        if (p.schema.$ref) {
          const ref = p.schema.$ref.replace('#/components/schemas/', '');
          const target = globalSpec.components?.schemas?.[ref];
          return resolveSchema(target, reqName);
        }

        if (p.schema.type === 'object') {
          return resolveSchema(p.schema, reqName);
        }

        return `  ${p.name}${p.required ? '' : '?'}: ${mapType(p.schema, 'request')};`;
      })
      .filter(Boolean)
      .join('\n');

    if (reqBody.isArrayRoot) {
      interfaceCode += `
/**
 * ${ep.description ?? ''} - 요청
 * ${ep.method.toUpperCase()} ${ep.fullUrl}
 */
${reqBody.typeDef}
`;
    } else {
      interfaceCode += `
/**
 * ${ep.description ?? ''} - 요청
 * ${ep.method.toUpperCase()} ${ep.fullUrl}
 */
export interface ${reqName} {
${pathParams.map((p: any) => `  ${p.name}: string | number;`).join('\n')}

${
  // forceWrapQuery && queryFieldLines
  //   ? `  req: {\n${queryFieldLines
  //       .split('\n')
  //       .map((l: any) => '    ' + l.trim())
  //       .join('\n')}\n  };`
  queryFieldLines
}

${reqBody.body ?? ''}
}
`;
    }

    const defaultFields: string[] = [];
    const defaultKeySet = new Set<string>();

    const queryFields: string[] = [];

    queryParams.forEach((p: any) => {
      if (!p.schema) return;

      if (p.schema.$ref) {
        const ref = p.schema.$ref.replace('#/components/schemas/', '');
        const target = globalSpec.components?.schemas?.[ref];
        queryFields.push(resolveSchema(target, reqName));
        return;
      }

      if (p.schema.type === 'object') {
        queryFields.push(resolveSchema(p.schema, reqName));
        return;
      }

      queryFields.push(`  ${p.name}?: ${mapType(p.schema)};`);
    });

    // path
    pathParams.forEach((p: any) => {
      if (!defaultKeySet.has(p.name)) {
        defaultKeySet.add(p.name);
        defaultFields.push(`  ${p.name}: ''`);
      }
    });

    // ⭐ query default 처리
    if (queryParams.length) {
      const queryDefaults: string[] = [];

      queryParams.forEach((p: any) => {
        if (!p.schema) return;

        if (p.schema.$ref) {
          const ref = p.schema.$ref.replace('#/components/schemas/', '');
          const target = globalSpec.components?.schemas?.[ref];

          const obj = buildDefaultObject(target);

          defaultFields.push(`  ${p.name}: ${obj}`);
          return;
        }

        if (p.schema.type === 'object') {
          const obj = buildDefaultObject(p.schema);

          defaultFields.push(`  ${p.name}: ${obj}`);
          return;
        }

        queryDefaults.push(`    ${p.name}: ${buildDefaultValue(p.schema)}`);
      });

      queryDefaults.forEach((line) => {
        const key = line.trim().split(':')[0];

        if (!defaultKeySet.has(key)) {
          defaultKeySet.add(key);
          defaultFields.push(line.replace(/^ {4}/, '  '));
        }
      });
    }

    // body
    // ⭐ requestBody $ref resolve 후 default 생성
    const resolvedReqSchema = (() => {
      if (!reqSchema) return null;

      if (reqSchema.$ref) {
        const ref = reqSchema.$ref.replace('#/components/schemas/', '');
        return globalSpec.components?.schemas?.[ref];
      }

      return reqSchema;
    })();

    // if (resolvedReqSchema?.type === 'object') {
    //   const obj = buildDefaultObject(resolvedReqSchema);

    //   if (obj.startsWith('{')) {
    //     const lines = obj.replace(/^{|}$/g, '').split('\n').filter(Boolean);

    //     lines
    //       .map((l) => l.trim())
    //       .filter((l) => !l.includes(': []')) // ⭐ 배열 flatten 방지
    //       .forEach((l) => {
    //         const key = l.trim().split(':')[0];

    //         if (!defaultKeySet.has(key)) {
    //           defaultKeySet.add(key);
    //           defaultFields.push(l.replace(/,$/, ''));
    //         }
    //       });
    //   }
    // }
    if (resolvedReqSchema?.type === 'object') {
      const obj = buildDefaultObject(resolvedReqSchema);

      defaultFields.push(
        ...obj
          .replace(/^{|}$/g, '')
          .split('\n')
          .filter(Boolean)
          .map((l) => l.trim()),
      );
    }

    if (!reqBody.isArrayRoot && defaultFields.length) {
      interfaceCode += `
export const default${reqName}: ${reqName} = {
${defaultFields.map((v) => v.replace(/,+$/, '')).join(',\n')}
}
`;
    }

    if (ep.method === 'get' && resultSchema) {
      // ⭐ 배열이면 items만 꺼내서 interface 생성
      const targetSchema =
        resultSchema.type === 'array' ? resultSchema.items : resultSchema;

      const resolved = resolveSchema(targetSchema, resName);

      interfaceCode += `
/**
 * ${ep.description ?? ''} - 응답
 * ${ep.method.toUpperCase()} ${ep.fullUrl}
 */
export interface ${resName} {
${resolved}
}
`;
    }

    let urlPath = ep.fullUrl;
    pathParams.forEach((p: any) => {
      urlPath = urlPath.replace(`{${p.name}}`, `\${data?.${p.name}}`);
    });

    const hasQuery =
      queryParams.length > 0 && ['get', 'delete'].includes(ep.method);

    const hasArrayQuery =
      ['get', 'delete'].includes(ep.method) &&
      queryParams.some((p: any) => p.schema?.type === 'array');

    const payload = isMultipart ? 'formData' : useBody ? 'data' : null;

    const queryConfigParts: string[] = [];

    if (hasQuery) {
      queryConfigParts.push(`params: data ? { ...data } : undefined`);
    }

    if (hasArrayQuery) {
      queryConfigParts.push(
        `paramsSerializer: (p:any)=>qs.stringify(p, { arrayFormat: 'repeat' })`,
      );
    }

    if (isMultipart) {
      queryConfigParts.push(
        `headers: { 'Content-Type': 'multipart/form-data' }`,
      );
    }

    const queryConfigString = `
const queryConfig = {
${queryConfigParts.map((v) => `  ${v},`).join('\n')}
};
`;

    apiCode += `
/**
 * ${ep.description ?? ''}
 * ${ep.method.toUpperCase()} ${ep.fullUrl}
 */
export async function ${fnName}Api(
data?: ${reqName}
): Promise<${isBlob ? 'Blob' : 'DefaultResType'}> {
  try {
    ${
      isMultipart
        ? `
    const formData = new FormData();
    Object.entries(data || {}).forEach(([k,v]) => {
      if (Array.isArray(v)) {
        v.forEach(val => {
          if (typeof val === 'object' && !(val instanceof File) && !(val instanceof Blob)) {
            formData.append(k, JSON.stringify(val));
          } else {
            formData.append(k, val as any);
          }
        });
      } else if (v !== undefined && v !== null) {
        if (typeof v === 'object' && !(v instanceof File) && !(v instanceof Blob)) {
          formData.append(k, JSON.stringify(v));
        } else {
          formData.append(k, v as any);
        }
      }
    });
    `
        : ''
    }

   ${queryConfigString}
 ${
   !useBody
     ? `
return ${
         isBlob
           ? `await handleBlob(await baseApi.${ep.method}(\`${urlPath}\`, {
  ...queryConfig,
  responseType: 'blob' as const,
}))`
           : `await baseApi.${ep.method}(\`${urlPath}\`, {
  ...queryConfig
})`
       };
`
     : `
return ${
         isBlob
           ? `await handleBlob(await baseApi.${ep.method}(
  \`${urlPath}\`,
  ${payload},
  {
    ...queryConfig,
    responseType: 'blob' as const,
  }
))`
           : `await baseApi.${ep.method}(
  \`${urlPath}\`,
  ${payload},
  {
    ...queryConfig
  }
)`
       };
`
 }
  } catch (err: any) {
    return ${isBlob ? 'handleBlob(err)' : 'err.response'};
  }
}
`;
  });

  // array 내부 object interface 추가
  if (pendingInterfaces.length) {
    const sorted = [...pendingInterfaces].sort((a, b) => {
      return a.localeCompare(b);
    });

    interfaceCode += '\n' + sorted.join('\n');
  }
  if (needQs) {
    apiCode = `import qs from 'qs';\n` + apiCode;
  }

  const uniqueTypes = importTypes.filter((v, i, arr) => arr.indexOf(v) === i);

  apiCode =
    apiCode +
    `
import { ${uniqueTypes.join(', ')} } from '../interfaces/${safeName}';
`;

  fs.writeFileSync(apiFile, apiCode);
  fs.writeFileSync(interfaceFile, interfaceCode);
}

function resolveArrayType(
  prop: any,
  parentName?: string,
  key?: string,
  stack: Set<string> = new Set(),
  depth = 0,
  ctx: TypeContext = 'response', // ⭐ 추가
): string {
  if (!prop || depth > 10) return 'any[]';

  const items = prop.items;
  if (!items) return 'any[]';

  const interfaceName = `${parentName}${capitalize(key || 'List')}`;

  // ⭐ primitive array
  if (!items.$ref && items.type !== 'object' && items.type !== 'array') {
    return `${mapType(items, ctx)}[]`;
  }

  // ⭐ ref array
  if (items.$ref) {
    const ref = items.$ref.replace('#/components/schemas/', '');

    if (stack.has(ref)) {
      return 'any[]';
    }

    stack.add(ref);

    const target = globalSpec.components?.schemas?.[ref];
    if (!target) return 'any[]';

    const body = resolveSchema(
      target,
      interfaceName,
      new Set(stack),
      depth + 1,
      ctx,
    );

    if (!createdInterfaces.has(interfaceName)) {
      createdInterfaces.add(interfaceName);
      pendingInterfaces.push(`
export interface ${interfaceName} {
${body}
}
`);
    }

    return `${interfaceName}[]`;
  }

  // ⭐ object array
  if (items.type === 'object') {
    const body = resolveSchema(
      items,
      interfaceName,
      new Set(stack),
      depth + 1,
      ctx,
    );

    if (!createdInterfaces.has(interfaceName)) {
      createdInterfaces.add(interfaceName);
      pendingInterfaces.push(`
export interface ${interfaceName} {
${body}
}
`);
    }

    return `${interfaceName}[]`;
  }

  // ⭐ nested array
  if (items.type === 'array') {
    return resolveArrayType(
      items,
      interfaceName,
      'List',
      stack,
      depth + 1,
      ctx,
    );
  }

  return 'any[]';
}

function resolveSchema(
  schema: any,
  parentName?: string,
  stack: Set<string> = new Set(),
  depth = 0,
  ctx: TypeContext = 'response', // ⭐ 추가
): string {
  if (!schema) return ''; // ⭐ 추가

  if (depth > 15) return ''; // 안전 장치

  if (schema.allOf) {
    return schema.allOf
      .map((s: any) => resolveSchema(s, parentName, stack, depth, ctx))
      .join('\n');
  }

  if (schema.oneOf) {
    return schema.oneOf.map(mapType).join(' | ');
  }

  if (schema.enum) {
    return schema.enum.map((v: string) => `'${v}'`).join(' | ');
  }

  if (schema.$ref) {
    const ref = schema.$ref.replace('#/components/schemas/', '');

    // ⭐ 현재 경로에서 이미 방문한 ref면 중단 (순환 방지)
    // if (stack.has(ref)) {
    //   return '';
    // }

    stack.add(ref);

    const target = globalSpec?.components?.schemas?.[ref];
    if (!target) return '';
    return resolveSchema(target, parentName, new Set(stack), depth + 1, ctx);
  }

  if (schema.type === 'object') {
    return Object.entries(schema.properties || {})
      .map(([key, value]: any) => {
        // const optional = schema.required?.includes(key) ? '' : '?';
        const isRequired = Array.isArray(schema.required)
          ? schema.required.includes(key)
          : true;

        const optional = isRequired ? '' : '?';

        if (value.$ref) {
          const ref = value.$ref.replace('#/components/schemas/', '');
          const childName = `${parentName}${capitalize(key)}`;
          visitedRefs.add(ref);

          const target = globalSpec.components?.schemas?.[ref];
          const body = resolveSchema(target, childName, stack, depth + 1, ctx);

          if (!createdInterfaces.has(childName)) {
            createdInterfaces.add(childName);
            pendingInterfaces.push(`
export interface ${childName} {
${body}
}
`);
          }

          return `  ${key}${optional}: ${childName};`;
        }

        // if (schema.additionalProperties) {
        //   return `Record<string, ${mapType(schema.additionalProperties)}>`;
        // }

        if (value.type === 'array') {
          const itemType = resolveArrayType(
            value,
            parentName,
            key,
            stack,
            depth + 1,
            ctx,
          );
          return `  ${key}${optional}: ${itemType};`;
        }

        if (value.type === 'object') {
          const childName = `${parentName}${capitalize(key)}`;
          const body = resolveSchema(value, childName, stack, depth + 1, ctx);

          if (!createdInterfaces.has(childName)) {
            createdInterfaces.add(childName);
            pendingInterfaces.push(`
export interface ${childName} {
${body}
}
`);
          }

          return `  ${key}${optional}: ${childName};`;
        }

        return `  ${key}${optional}: ${mapType(value, ctx)};`;
      })
      .join('\n');
  }

  return '';
}

type TypeContext = 'request' | 'response';

function mapType(prop: any, ctx: TypeContext = 'response'): string {
  // file
  if (prop.format === 'binary') return 'File | null';

  if (prop.$ref) {
    return prop.$ref.replace('#/components/schemas/', '');
  }

  let baseType: string;

  switch (prop.type) {
    case 'integer':
    case 'number':
      baseType = 'number';
      break;
    case 'string':
      baseType = 'string';
      break;
    case 'boolean':
      baseType = 'boolean';
      break;
    case 'array':
      return `${mapType(prop.items, ctx)}[]`;
    case 'object':
      return 'Record<string, any>';
    case 'file':
      return 'File | Blob | null';
    default:
      return 'any';
  }

  // ⭐ 여기서 분기
  if (ctx === 'request') {
    return `${baseType} | null`;
  }

  if (ctx === 'response') {
    return prop.nullable ? `${baseType} | null` : baseType;
  }

  return baseType;
}

// 훅 생성 로직
function generateHookFiles(tag: string, endpoints: any[]) {
  const safeName = sanitizeFileName(tag);
  const baseDir = `./src/test/hooks/${safeName}`;

  fs.mkdirSync(baseDir, { recursive: true });

  endpoints.forEach((ep) => {
    const fnName = buildApiFunctionName(ep.method, ep.fullUrl); // getBoard
    const hookName = `use${capitalize(fnName)}`; // useGetBoard
    const baseName = buildInterfaceName(ep.method, ep.fullUrl);

    const reqName = `${baseName}ApiForm`;

    const filePath = `${baseDir}/${hookName}.ts`;

    const isGet = ep.method === 'get';

    const params = [
      ...ep.parameters.filter((p: any) => p.in === 'query'),
      ...ep.parameters.filter((p: any) => p.in === 'path'),
    ];

    const code = isGet
      ? buildGetHookCode(hookName, fnName, reqName, safeName, params)
      : buildMutationHookCode(hookName, fnName, reqName, safeName);

    fs.writeFileSync(filePath, code);
  });
}

function buildGetHookCode(
  hookName: string,
  fnName: string,
  reqName: string,
  tag: string,
  params: any[],
) {
  const enabledCondition = buildEnabledCondition(params);

  return `
import { useQuery } from '@tanstack/react-query';
import { ${reqName} } from '../../interfaces/${tag}';
import { ${fnName}Api } from '../../apis/${tag}';

export const ${hookName} = (data?: ${reqName}) => {
  return useQuery({
    queryKey: ['${fnName}', data],
    queryFn: () => ${fnName}Api(data),
    enabled: ${enabledCondition},
    select: (data) => data?.data?.result ?? [],
  });
};
`;
}

function buildMutationHookCode(
  hookName: string,
  fnName: string,
  reqName: string,
  tag: string,
) {
  return `
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { ${reqName} } from '../../interfaces/${tag}';
import { ${fnName}Api } from '../../apis/${tag}';
import { useModal } from '../../common/hooks/useModal';
import useGoToNavigation from '../../common/hooks/useGoToNavigation';

export const ${hookName} = (depth: number = 5) => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();

  return useMutation({
    mutationFn: (data?: ${reqName}) => ${fnName}Api(data),

    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
      // qc.invalidateQueries({ queryKey: [''] });
        handleModal({
          isOpen: true,
          contents: '',
          type: 'alert',
          depth,
        });
        return;
      }

      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '',
        type: 'alert',
        depth,
      });
    },

    onError: () => {
      handleModal({
        isOpen: true,
        contents: '',
        type: 'alert',
        depth,
      });
    },
  });
};
`;
}
function buildEnabledCondition(params: any[]) {
  const requiredParams = params.filter((p) => p.required);

  if (!requiredParams.length) return 'true';

  return requiredParams.map((p) => `!!data?.${p.name}`).join(' && ');
}

const sanitizeFileName = (name: string) =>
  name
    .replace(/[<>:"/\\|?*]/g, '') // 윈도우 금지 문자 제거
    .replace(/\s+/g, '-')
    .replace(/>/g, '-') // 추가 안전 처리
    .trim();

main();
