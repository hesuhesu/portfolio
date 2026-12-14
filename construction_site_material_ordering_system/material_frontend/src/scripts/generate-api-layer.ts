import fs from 'fs';

// npm install dotenv
// npm install -D @types/dotenv
// npm i -D @types/node
// npm install -D @openapitools/openapi-generator-cli
// npm install -D tsx
// npm install --save-dev @types/qs

let globalSpec: any;

const pendingInterfaces: string[] = [];

const createdInterfaces = new Set<string>();

// Todo: 실제 API 명세 URL로 변경
// const SPEC_URL = `http://localhost:8080/material/v3/api-docs`;
const SPEC_URL = `https://www.이대리.com/material/v3/api-docs`;
// const SPEC_URL = `http://redcube.pw:8100/material/v3/api-docs`;

// GET 요청이 BLOB 응답인 경우 handleBlob으로 감싸서 반환하도록 엔드 포인트 추가
const BLOB_ENDPOINTS = [
  { method: 'get', url: '/api/material/manual' },
  { method: 'post', url: '/api/material/export' },
];

// ⭐ query object 강제 wrapping endpoint -> req 가 있는 query 인데 인식하지 못하는 경우가 있어 생성
const FORCE_QUERY_WRAPPING = ['/api/statistics/event'];

// GET 요청 검수용 파일 생성
function ensureBlobUtil() {
  const utilDir = './src/api/test/util';
  const utilPath = `${utilDir}/blob.ts`;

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
  const spec = await res.json();
  globalSpec = spec;

  const fileMap: Record<string, any[]> = {};

  Object.entries(spec.paths).forEach(([url, methods]: any) => {
    Object.entries(methods).forEach(([method, op]: any) => {
      if (!url.startsWith('/api/')) return;

      const tag = op.tags?.[0] ?? 'default';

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

  Object.entries(fileMap).forEach(([tag, endpoints]) => {
    const normalizedTag = normalizeTag(tag); // 여기서 한 번만 처리
    generateCategoryFile(normalizedTag, endpoints);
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
    const target = globalSpec.components.schemas[ref];
    return extractResultSchema(target);
  }

  const resultProp = schema.properties?.result;

  if (!resultProp) return schema;

  if (resultProp.$ref) {
    const ref = resultProp.$ref.replace('#/components/schemas/', '');
    return globalSpec.components.schemas[ref];
  }

  // ⭐ 배열인 경우도 내려가서 처리
  if (resultProp.type === 'array') {
    if (resultProp.items?.$ref) {
      const ref = resultProp.items.$ref.replace('#/components/schemas/', '');
      return { type: 'array', items: globalSpec.components.schemas[ref] };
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
const sanitizeFileName = (name: string) =>
  name
    .replace(/[<>:"/\\|?*]/g, '') // 윈도우 금지 문자 제거
    .replace(/\s+/g, '-')
    .replace(/>/g, '-') // 추가 안전 처리
    .trim();

function segmentToPascal(segment: string) {
  return segment
    .replace(/[{}]/g, '') // path param 제거
    .split('-') // ⭐ 하이픈 기준 분리
    .map((part) =>
      part
        .replace(/[-_.:]/g, ' ')
        .split(' ')
        .filter(Boolean)
        .map(capitalize)
        .join(''),
    )
    .join('');
}
// default 값 생성 함수
function buildDefaultValue(prop: any) {
  // ⭐ file / binary 최우선 처리
  if (prop.format === 'binary' || prop.type === 'file') return 'null';

  if (prop.type === 'array') return '[]';
  if (prop.type === 'integer' || prop.type === 'number') return 'null';
  if (prop.type === 'boolean') return 'false';
  if (prop.type === 'string') return "''";
  return 'undefined';
}
function buildDefaultObject(schema: any): string {
  if (!schema) return 'undefined';

  if (schema.$ref) {
    const ref = schema.$ref.replace('#/components/schemas/', '');
    const target = globalSpec.components.schemas[ref];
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
    return `${k}: ${buildDefaultObject(v)}`;
  });

  return `{\n${body.map((v) => '  ' + v).join(',\n')}\n}`;
}

// 실제 사용 시 아래 경로에 /test 빼기
function generateCategoryFile(tag: string, endpoints: any[]) {
  let needQs = false;

  pendingInterfaces.length = 0;
  visitedRefs.clear();
  createdInterfaces.clear();

  const safeName = sanitizeFileName(tag);
  const apiFile = `./src/api/test/${safeName}.ts`;
  const interfaceFile = `./src/api/test/interface/${safeName}.ts`;

  fs.mkdirSync('./src/api/test', { recursive: true });
  fs.mkdirSync('./src/api/test/interface', { recursive: true });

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

    const forceWrapQuery = FORCE_QUERY_WRAPPING.includes(ep.fullUrl);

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
      : ep.requestBody?.content?.['application/json']?.schema;
    const resSchema =
      ep.responses?.['200']?.content?.['application/json']?.schema;

    const reqBody = resolveSchema(reqSchema, reqName);

    const resultSchema = extractResultSchema(resSchema);
    const resBody = resolveSchema(resultSchema, resName);

    const useBody =
      ['post', 'put', 'patch', 'delete'].includes(ep.method) &&
      !!reqBody &&
      !isMultipart;

    const queryFieldLines = queryParams
      .map((p: any) => {
        if (!p.schema) return '';

        if (p.schema.$ref) {
          const ref = p.schema.$ref.replace('#/components/schemas/', '');
          const target = globalSpec.components.schemas[ref];
          return resolveSchema(target, reqName);
        }

        if (p.schema.type === 'object') {
          return resolveSchema(p.schema, reqName);
        }

        return `  ${p.name}${p.required ? '' : '?'}: ${mapType(p.schema)};`;
      })
      .filter(Boolean)
      .join('\n');

    interfaceCode += `
    /**
 * ${ep.description ?? ''} - 요청
 * ${ep.method.toUpperCase()} ${ep.fullUrl}
 */
export interface ${reqName} {
${pathParams.map((p: any) => `  ${p.name}: string | number;`).join('\n')}

${
  forceWrapQuery && queryFieldLines
    ? `  req: {\n${queryFieldLines
        .split('\n')
        .map((l: any) => '    ' + l.trim())
        .join('\n')}\n  };`
    : queryFieldLines
}

${reqBody}
}
`;

    const defaultFields: string[] = [];
    const defaultKeySet = new Set<string>();

    const queryFields: string[] = [];

    queryParams.forEach((p: any) => {
      if (!p.schema) return;

      if (p.schema.$ref) {
        const ref = p.schema.$ref.replace('#/components/schemas/', '');
        const target = globalSpec.components.schemas[ref];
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
          const target = globalSpec.components.schemas[ref];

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

      if (forceWrapQuery) {
        const alreadyHasReq = defaultFields.some((v) => v.includes('req:'));

        if (!alreadyHasReq) {
          defaultFields.push(`  req: {\n${queryDefaults.join(',\n')}\n  }`);
        }
      } else {
        queryDefaults.forEach((line) => {
          const key = line.trim().split(':')[0];

          if (!defaultKeySet.has(key)) {
            defaultKeySet.add(key);
            defaultFields.push(line.replace(/^ {4}/, '  '));
          }
        });
      }
    }

    // body
    // ⭐ requestBody $ref resolve 후 default 생성
    const resolvedReqSchema = (() => {
      if (!reqSchema) return null;

      if (reqSchema.$ref) {
        const ref = reqSchema.$ref.replace('#/components/schemas/', '');
        return globalSpec.components.schemas[ref];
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

    if (defaultFields.length) {
      interfaceCode += `
export const default${reqName}: ${reqName} = {
${defaultFields.map((v) => v.replace(/,+$/, '')).join(',\n')}
}
`;
    }

    if (resBody) {
      interfaceCode += `
      /**
 * ${ep.description ?? ''} - 응답
 * ${ep.method.toUpperCase()} ${ep.fullUrl}
 */
export interface ${resName} {
${resBody}
}
`;
    }

    let urlPath = ep.fullUrl;
    pathParams.forEach((p: any) => {
      urlPath = urlPath.replace(`{${p.name}}`, `\${data.${p.name}}`);
    });

    const hasQuery =
      queryParams.length > 0 && ['get', 'delete'].includes(ep.method);
    const hasParams = pathParams.length || queryParams.length || reqBody;

    const hasArrayQuery =
      ['get', 'delete'].includes(ep.method) &&
      queryParams.some((p: any) => p.schema?.type === 'array');

    const payload = isMultipart ? 'formData' : useBody ? 'data' : '';

    apiCode += `
/**
 * ${ep.description ?? ''}
 * ${ep.method.toUpperCase()} ${ep.fullUrl}
 */
export async function ${fnName}Api(
${hasParams ? `  data: ${reqName}` : ''}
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

   const queryConfig = {
  ${hasQuery ? `params: ${forceWrapQuery ? 'data.req' : 'data'},` : ''}
  ${
    hasArrayQuery
      ? `paramsSerializer: (p:any)=>qs.stringify(${forceWrapQuery ? 'p.req' : 'p'},{arrayFormat:'repeat'}),`
      : ''
  }
  ${isMultipart ? "headers: { 'Content-Type': 'multipart/form-data' }," : ''}
};
 ${
   !useBody
     ? `
const res = await baseApi.${ep.method}(\`${urlPath}\`, {
  ...queryConfig,
  ${isBlob ? "responseType: 'blob' as const," : ''}
});
return ${isBlob ? 'handleBlob(res)' : 'res'};
`
     : `
const res = await baseApi.${ep.method}(
  \`${urlPath}\`,
  ${payload},
  {
    ...queryConfig,
    ${isBlob ? "responseType: 'blob' as const," : ''}
  }
);
return ${isBlob ? 'handleBlob(res)' : 'res'};
`
 }
  } catch (err: any) {
    return ${isBlob ? 'handleBlob(err)' : 'err'};
  }
}
`;
  });

  // array 내부 object interface 추가
  if (pendingInterfaces.length) {
    interfaceCode += '\n' + pendingInterfaces.join('\n');
  }

  if (needQs) {
    apiCode = `import qs from 'qs';\n` + apiCode;
  }

  const uniqueTypes = importTypes.filter((v, i, arr) => arr.indexOf(v) === i);

  apiCode =
    apiCode +
    `
import { ${uniqueTypes.join(', ')} } from './interface/${safeName}';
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
): string {
  if (!prop || depth > 10) return 'any[]';

  const items = prop.items;
  if (!items) return 'any[]';

  const interfaceName = `${parentName}${capitalize(key || 'List')}`;

  // ⭐ primitive array
  if (!items.$ref && items.type !== 'object' && items.type !== 'array') {
    return `${mapType(items)}[]`;
  }

  // ⭐ ref array
  if (items.$ref) {
    const ref = items.$ref.replace('#/components/schemas/', '');

    if (stack.has(ref)) {
      return 'any[]';
    }

    stack.add(ref);

    const target = globalSpec.components.schemas[ref];
    if (!target) return 'any[]';

    const body = resolveSchema(
      target,
      interfaceName,
      new Set(stack),
      depth + 1,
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
    const body = resolveSchema(items, interfaceName, new Set(stack), depth + 1);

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
    return resolveArrayType(items, interfaceName, 'List', stack, depth + 1);
  }

  return 'any[]';
}

function resolveSchema(
  schema: any,
  parentName?: string,
  stack: Set<string> = new Set(),
  depth = 0,
): string {
  if (!schema) return ''; // ⭐ 추가

  if (depth > 15) return ''; // 안전 장치

  if (schema.$ref) {
    const ref = schema.$ref.replace('#/components/schemas/', '');

    // ⭐ 현재 경로에서 이미 방문한 ref면 중단 (순환 방지)
    if (stack.has(ref)) {
      return '';
    }

    stack.add(ref);

    const target = globalSpec?.components?.schemas?.[ref];
    if (!target) return '';
    return resolveSchema(target, parentName, new Set(stack), depth + 1);
  }

  if (schema.type === 'object') {
    return Object.entries(schema.properties || {})
      .map(([key, value]: any) => {
        const optional = schema.required?.includes(key) ? '' : '?';

        if (value.$ref) {
          const ref = value.$ref.replace('#/components/schemas/', '');
          const childName = `${parentName}${capitalize(key)}`;
          visitedRefs.add(ref);

          const target = globalSpec.components.schemas[ref];
          const body = resolveSchema(target, childName, stack, depth + 1);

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

        if (value.type === 'array') {
          const itemType = resolveArrayType(value, parentName, key, stack);
          return `  ${key}${optional}: ${itemType};`;
        }

        if (value.type === 'object') {
          const childName = `${parentName}${capitalize(key)}`;
          const body = resolveSchema(value, childName, stack, depth + 1);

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

        return `  ${key}${optional}: ${mapType(value)};`;
      })
      .join('\n');
  }

  return '';
}

function mapType(prop: any): string {
  if (prop.format === 'binary') return 'File | null';

  if (prop.$ref) {
    return prop.$ref.replace('#/components/schemas/', '');
  }

  switch (prop.type) {
    case 'integer':
    case 'number':
      return prop.nullable ? 'number | null' : 'number | null';
    case 'string':
      return 'string';
    case 'boolean':
      return 'boolean';
    case 'array':
      return `${mapType(prop.items)}[]`;
    case 'object':
      return 'Record<string, any>';
    case 'file':
      return 'File | Blob | null';
    default:
      return 'any';
  }
}

function buildApiFunctionName(method: string, fullUrl: string) {
  const path = fullUrl.replace('/api/', '');

  const name = path.split('/').filter(Boolean).map(segmentToPascal).join('');

  return method.toLowerCase() + name;
}

function buildInterfaceName(method: string, fullUrl: string) {
  const path = fullUrl.replace('/api/', '');

  const name = path.split('/').filter(Boolean).map(segmentToPascal).join('');

  return capitalize(method.toLowerCase()) + name;
}

function capitalize(str: string) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

main();
