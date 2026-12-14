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

const CURRENT = './src/auto_apis/current-api.json';

// GET 요청이 BLOB 응답인 경우 handleBlob으로 감싸서 반환하도록 엔드 포인트 추가
const BLOB_ENDPOINTS = [
  { method: 'get', url: '/api/chemtopia/manual' },
  { method: 'post', url: '/api/chemtopia/export' },
];

// ⭐ query object 강제 wrapping endpoint -> req 가 있는 query 인데 인식하지 못하는 경우가 있어 생성

// GET 요청 검수용 파일 생성
function ensureBlobUtil() {
  const __filename = fileURLToPath(import.meta.url);
  const __dirname = path.dirname(__filename);

  const utilDir = path.resolve(__dirname, '../auto_apis/util');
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

  // mock 생성물은 매번 최신으로 유지(이전 규칙/파일명 잔재 제거)
  // - handlers/data/worker.ts를 통째로 재생성하는 방식이 가장 안전함
  try {
    fs.rmSync('./src/mocks', { recursive: true, force: true });
  } catch {
    // ignore
  }

  const fileMap: Record<string, any[]> = {};

  const orderedPaths = Object.keys(spec.paths);

  orderedPaths.forEach((url) => {
    const methods = spec.paths[url];

    Object.keys(methods).forEach((method) => {
      const op = methods[method];

      // if (!url.startsWith('/api/')) return;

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
  const allTags = Object.keys(fileMap);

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
    // generateMockHandlers(tag, endpoints);
  });

  // generateMockWorker(allTags);

  console.log('API / interface generated');
}

/** @preserve 선언 제외 3단계 */
function writeFileWithPreserve(filePath: string, newCode: string) {
  if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, newCode);
    return;
  }

  const oldCode = fs.readFileSync(filePath, 'utf-8');

  const oldImports = extractImports(oldCode);
  const preserveBlocks = extractPreserveBlocks(oldCode);

  let finalCode = mergeImports(oldImports, newCode);

  preserveBlocks.forEach((block, fnName) => {
    finalCode = replaceFunctionBlock(finalCode, fnName, block);
  });

  fs.writeFileSync(filePath, finalCode);
}
function replaceFunctionBlock(
  code: string,
  fnName: string,
  preserveBlock: string,
) {
  const startRegex = new RegExp(
    `export\\s+async\\s+function\\s+${fnName}\\s*\\(`,
  );

  const startMatch = startRegex.exec(code);

  if (!startMatch) return code;

  const startIndex = startMatch.index;

  let braceStart = code.indexOf('{', startIndex);

  if (braceStart === -1) return code;

  let depth = 0;
  let endIndex = braceStart;

  for (let i = braceStart; i < code.length; i++) {
    if (code[i] === '{') depth++;
    if (code[i] === '}') depth--;

    if (depth === 0) {
      endIndex = i;
      break;
    }
  }

  return code.slice(0, startIndex) + preserveBlock + code.slice(endIndex + 1);
}
function extractImports(code: string): string[] {
  const matches = code.match(/^import[\s\S]*?from\s+['"][^'"]+['"];?$/gm);
  return matches ?? [];
}
function mergeImports(oldImports: string[], newCode: string): string {
  const newImports = extractImports(newCode);
  const allImports = [...oldImports, ...newImports];

  const namedImportMap = new Map<string, Set<string>>();
  const defaultImportMap = new Map<string, string>();

  allImports.forEach((imp) => {
    const fromMatch = imp.match(/from\s+['"]([^'"]+)['"]/);
    if (!fromMatch) return;

    const importPath = fromMatch[1];

    const namedMatch = imp.match(/import\s*{([\s\S]*?)}\s*from/);

    if (namedMatch) {
      const names = namedMatch[1]
        .split(',')
        .map((v) => v.trim())
        .filter(Boolean);

      if (!namedImportMap.has(importPath)) {
        namedImportMap.set(importPath, new Set());
      }

      names.forEach((name) => {
        namedImportMap.get(importPath)!.add(name);
      });

      return;
    }

    const defaultMatch = imp.match(/import\s+([A-Za-z0-9_]+)\s+from/);

    if (defaultMatch) {
      defaultImportMap.set(importPath, defaultMatch[1]);
    }
  });

  const defaultImports = Array.from(defaultImportMap.entries()).map(
    ([path, name]) => `import ${name} from '${path}';`,
  );

  const namedImports = Array.from(namedImportMap.entries()).map(
    ([path, names]) =>
      `import {\n  ${Array.from(names).sort().join(',\n  ')},\n} from '${path}';`,
  );

  function removeImportBlock(code: string): string {
    const lines = code.split('\n');

    let bodyStartIndex = 0;
    let inImport = false;

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i].trim();

      if (line.startsWith('import')) {
        inImport = true;
        bodyStartIndex = i + 1;

        if (line.endsWith(';')) {
          inImport = false;
        }

        continue;
      }

      if (inImport) {
        bodyStartIndex = i + 1;

        if (line.endsWith(';')) {
          inImport = false;
        }

        continue;
      }

      if (!line) {
        bodyStartIndex = i + 1;
        continue;
      }

      break;
    }

    return lines.slice(bodyStartIndex).join('\n');
  }
  const body = removeImportBlock(newCode);

  return `${[...defaultImports, ...namedImports].join('\n')}\n\n${body}`;
}
function mergePreservedContent(filePath: string, newCode: string): string {
  if (!fs.existsSync(filePath)) {
    return newCode;
  }

  const oldCode = fs.readFileSync(filePath, 'utf-8');

  const preserveRegex = /\/\/\s*@preserve-start[\s\S]*?\/\/\s*@preserve-end/g;

  const oldPreservedBlocks = oldCode.match(preserveRegex);

  if (!oldPreservedBlocks?.length) {
    return newCode;
  }

  let blockIndex = 0;

  return newCode.replace(
    preserveRegex,
    () => oldPreservedBlocks[blockIndex++] ?? '',
  );
}

function extractPreserveBlocks(code: string): Map<string, string> {
  const blocks = new Map<string, string>();

  const regex =
    /\/\/\s*@preserve-start[\s\S]*?export\s+(?:async\s+function\s+([A-Za-z0-9_]+)|const\s+([A-Za-z0-9_]+))[\s\S]*?\/\/\s*@preserve-end/g;

  let match: RegExpExecArray | null;

  while ((match = regex.exec(code)) !== null) {
    const fullBlock = match[0];
    const fnName = match[1] || match[2];

    if (fnName) {
      blocks.set(fnName, fullBlock);
    }
  }

  return blocks;
}
function replaceGeneratedBlock(
  newCode: string,
  key: string,
  preservedBlock: string,
) {
  const regex = new RegExp(
    `// @preserve-start ${key}[\\s\\S]*?// @preserve-end ${key}`,
    'g',
  );

  return newCode.replace(regex, preservedBlock);
}
function normalizeTag(tag: string) {
  return tag
    .replace(/[\/\\]/g, '')
    .replace(/\s+/g, '')
    .replace(/API/gi, '')
    .trim();
}
function extractResultSchema(schema: any): any {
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

  // anyOf/oneOf/allOf 처리 (간단 전략: first 또는 merge)
  if (Array.isArray(schema.oneOf) && schema.oneOf.length > 0) {
    return generateMockValue(schema.oneOf[0], stack);
  }
  if (Array.isArray(schema.anyOf) && schema.anyOf.length > 0) {
    return generateMockValue(schema.anyOf[0], stack);
  }
  if (Array.isArray(schema.allOf) && schema.allOf.length > 0) {
    // allOf는 객체 merge (겹치는 키는 뒤가 덮어씀)
    return schema.allOf.reduce((acc: any, s: any) => {
      const v = generateMockValue(s, stack);
      if (v && typeof v === 'object' && !Array.isArray(v))
        return { ...acc, ...v };
      return acc;
    }, {});
  }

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
  if (schema.type === 'string') {
    if (Array.isArray(schema.enum) && schema.enum.length > 0)
      return schema.enum[0];
    // format 기반 더미 값
    switch (schema.format) {
      case 'date-time':
        return '2020-01-01T00:00:00.000Z';
      case 'date':
        return '2020-01-01';
      case 'email':
        return 'mock@example.com';
      case 'uuid':
        return '00000000-0000-0000-0000-000000000000';
      case 'uri':
      case 'url':
        return 'https://example.com';
      case 'binary':
        return null;
      default:
        return 'mock';
    }
  }
  if (schema.type === 'number' || schema.type === 'integer') return 0;
  if (schema.type === 'boolean') return true;
  if (schema.type === 'array') {
    // 리스트 UI를 위해 기본 2개 정도 생성
    const item = generateMockValue(schema.items, stack);
    return [item, item];
  }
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

  const mockDir = './src/mocks';
  const dataDir = `${mockDir}/data`;
  const handlerDir = `${mockDir}/handlers`;

  fs.mkdirSync(dataDir, { recursive: true });
  fs.mkdirSync(handlerDir, { recursive: true });

  const handlerLines: string[] = [];
  const importLines: string[] = [];

  const toMswPath = (openApiPath: string) =>
    openApiPath.replace(/\{(\w+)\}/g, ':$1');

  const sanitizeMockDataFilePart = (v: string) =>
    v
      .replace(/^\//, '')
      .replace(/\{(\w+)\}/g, '$1')
      .replace(/[\/\\]/g, '-') // path separator -> -
      .replace(/[^a-zA-Z0-9._-]/g, '')
      .replace(/-+/g, '-')
      .trim();

  const toIdentifier = (v: string) =>
    v
      .replace(/[^a-zA-Z0-9_$]/g, '_')
      .replace(/_+/g, '_')
      .replace(/^(\d)/, '_$1');

  endpoints.forEach((ep) => {
    const method = ep.method.toLowerCase();
    const url = ep.fullUrl;

    const responses = ep.responses ?? {};
    const successStatus = Object.keys(responses).find((code) =>
      code.startsWith('2'),
    );

    const successCode = successStatus ? Number(successStatus) : 200;

    // ✅ v2 대응 + json 우선 선택
    const resContent =
      successStatus !== undefined ? responses[successStatus]?.content : null;

    const resType = resContent
      ? resContent['application/json']
        ? 'application/json'
        : Object.keys(resContent)[0]
      : null;

    const resSchema = resType ? resContent[resType]?.schema : null;

    const resultSchema = extractResultSchema(resSchema);
    const mockData = generateMockValue(resultSchema);

    const fileName = `${method}-${sanitizeMockDataFilePart(url)}.json`;
    const filePath = `${dataDir}/${fileName}`;

    fs.writeFileSync(filePath, JSON.stringify(mockData, null, 2));

    const importVar = toIdentifier(
      `__mock_${method}_${sanitizeMockDataFilePart(url)}`,
    );
    importLines.push(`import ${importVar} from '../data/${fileName}';`);

    handlerLines.push(
      `  http.${method}('${toMswPath(url)}', () => {\n` +
        (successCode === 204
          ? `    return new HttpResponse(null, { status: ${successCode} });\n`
          : `    return HttpResponse.json(\n      ${importVar},\n      { status: ${successCode} }\n    );\n`) +
        `  })`,
    );
  });

  const finalCode = `
import { http, HttpResponse } from 'msw';
${importLines.join('\n')}

export const ${safeName}Handlers = [
${handlerLines.join(',\n')}
];
`;

  fs.writeFileSync(`${handlerDir}/${safeName}.ts`, finalCode);
}
function generateMockWorker(tags: string[]) {
  const mockDir = './src/mocks';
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
  const apiFile = `./src/__generated__/auto_apis/${safeName}.ts`;
  const interfaceFile = `./src/__generated__/auto_interfaces/${safeName}.ts`;
  fs.mkdirSync('./src/__generated__/auto_apis', { recursive: true });
  fs.mkdirSync('./src/__generated__/auto_interfaces', { recursive: true });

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

    const resContent =
      successStatus !== undefined ? responses[successStatus]?.content : null;

    const firstResType = resContent ? Object.keys(resContent)[0] : null;

    const resSchema = firstResType ? resContent[firstResType]?.schema : null;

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

      queryFields.push(`  ${p.name}?: ${mapType(p.schema, 'request')};`);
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
    throw ${isBlob ? 'handleBlob(err)' : 'err.response'};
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
    `
import { ${uniqueTypes.join(', ')} } from '../auto_interfaces/${safeName}';
` + apiCode;

  // fs.writeFileSync(apiFile, apiCode);
  writeFileWithPreserve(apiFile, apiCode);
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
  const baseDir = `./src/__generated__/auto_hooks/${safeName}`;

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
      ? buildGetHookCode(
          hookName,
          fnName,
          reqName,
          safeName,
          params,
          ep.description,
          ep.method,
          ep.fullUrl,
        )
      : buildMutationHookCode(
          hookName,
          fnName,
          reqName,
          safeName,
          ep.description,
          ep.method,
          ep.fullUrl,
        );

    // fs.writeFileSync(filePath, code);
    // writeFileWithPreserve(filePath, code);
    // const mergedCode = mergePreservedContent(filePath, code);

    // fs.writeFileSync(filePath, mergedCode);
    writeHookWithPreserve(filePath, code);
  });
}
function writeHookWithPreserve(filePath: string, newCode: string) {
  const preserveRegex =
    /\/\/\s*@preserve-start[\r\n]+([\s\S]*?)[\r\n]+\/\/\s*@preserve-end/g;

  if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, newCode);
    return;
  }

  const oldCode = fs.readFileSync(filePath, 'utf-8');

  const oldMatch = oldCode.match(preserveRegex);

  if (!oldMatch?.length) {
    fs.writeFileSync(filePath, newCode);
    return;
  }

  const newMatch = newCode.match(preserveRegex);

  if (!newMatch?.length) {
    // 새 템플릿에 preserve 블록이 없으면 기존 전체 유지
    fs.writeFileSync(filePath, oldCode);
    return;
  }

  let index = 0;

  const merged = newCode.replace(preserveRegex, () => oldMatch[index++] ?? '');

  fs.writeFileSync(filePath, merged);
}

function buildGetHookCode(
  hookName: string,
  fnName: string,
  reqName: string,
  tag: string,
  params: any[],
  description: string,
  method: string,
  url: string,
) {
  const enabledCondition = buildEnabledCondition(params);

  return `
import { useQuery } from '@tanstack/react-query';
import { ${reqName} } from '../../auto_interfaces/${tag}';
import { ${fnName}Api } from '../../auto_apis/${tag}';

/**
 * ${description || ''}
 * ${method.toUpperCase()} ${url}
 * Hook: ${hookName}
 */
export const ${hookName} = (data?: ${reqName}) => {
  return useQuery({
    queryKey: ['${fnName}', data],
    queryFn: () => ${fnName}Api(data),
    enabled: ${enabledCondition},
    select: (data) => data?.data?.result ?? [],
    // meta: { showSpinner: false },
  });
};
`;
}

function buildMutationHookCode(
  hookName: string,
  fnName: string,
  reqName: string,
  tag: string,
  description: string,
  method: string,
  url: string,
) {
  return `
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { ${reqName} } from '../../auto_interfaces/${tag}';
import { ${fnName}Api } from '../../auto_apis/${tag}';
import { useModal } from '../../common/hooks/useModal';
import useGoNavigation from '../../common/hooks/useGoNavigation';


/**
 * ${description || ''}
 * ${method.toUpperCase()} ${url}
 * Hook: ${hookName}
 */
export const ${hookName} = (depth: number = 8) => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  const { goToNavigation } = useGoNavigation();

  return useMutation({
    mutationFn: (data?: ${reqName}) => ${fnName}Api(data),

    onSuccess: (res) => {
        // qc.invalidateQueries({ queryKey: [''] });
        handleModal({
          isOpen: true,
          contents: res?.data?.message ?? '',
          type: 'alert',
          depth,
        });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: err?.data?.message ?? '에러가 발생했습니다.',
        type: 'error',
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
