/**
 * @file OpenAPI → apis / interfaces / hooks / mocks 코드 생성기
 * @command npm run api:gen
 * @env SPEC_URL (필수), API_GEN_MODE, API_GEN_ALL, API_GEN_STRICT, API_GEN_REQUIRED_POLICY 등
 * @output 신규 생성: src/test/{apis,hooks,interfaces,mocks} · 덮어쓰기: src/{apis,hooks,interfaces,mocks}
 * @manual src/scripts/generate-api-layer-manual.md
 */
import { execSync } from 'child_process';
import dotenv from 'dotenv';
import fs from 'fs';
import { OpenAPIV3 } from 'openapi-types';
import path from 'path';
import prettier from 'prettier';
import readline from 'readline';
import { fileURLToPath } from 'url';
import {
  buildApiFunctionName,
  buildInterfaceName,
  capitalize,
} from './generate-api-layer/naming';
import { ApiGenDiagnostics } from './generate-api-layer/diagnostics';
import {
  getSchemaFromContent,
  isPropertyRequired,
  pickPreferredContentType,
  readRequiredPolicy,
  readResponseWrapperMode,
  shouldPreserveDefaults,
  toEnabledAccessor,
  type RequiredPolicy,
} from './generate-api-layer/schemaUtils';
import {
  auditGeneratedInterfaces,
  validateOpenApiSpec,
} from './generate-api-layer/specValidator';
import {
  assemblePendingInterfaces,
  getNamesInsidePreserveBlocks,
  mergeInterfacePreserveBlocks,
  type PendingInterfaceDecl,
} from './generate-api-layer/interfaceAssembly';
import {
  API_GEN_CURRENT_SPEC,
  ApiGenLayerPaths,
  ApiGenOutputMode,
  getGeneratedLayerDirs,
  getLayerPaths,
  getProjectRoot,
  ensureSharedApisInfrastructure,
  resolveOutputModeFromEnv,
} from './generate-api-layer/outputPaths';

dotenv.config();

// npm install dotenv openapi-types && npm install -D @types/dotenv @types/node @openapitools/openapi-generator-cli tsx @types/qs ts-morph

let globalSpec: OpenAPIV3.Document;
let apiGenDiagnostics = new ApiGenDiagnostics();
let requiredPolicy: RequiredPolicy = readRequiredPolicy();
const generatedInterfaceFiles: string[] = [];

const pendingInterfaces: PendingInterfaceDecl[] = [];

/** 중첩 schema → 별도 export interface (이름·코드 쌍으로 보관) */
function pushPendingInterface(name: string, body: string) {
  if (createdInterfaces.has(name)) return;
  createdInterfaces.add(name);
  pendingInterfaces.push({
    name,
    code: `
export interface ${name} {
${body}
}
`,
  });
}

const createdInterfaces = new Set<string>();

/** 현재 실행의 출력 모드·경로 (신규 생성 src/test vs 운영 덮어쓰기) */
let currentOutputMode: ApiGenOutputMode = 'staging';
let currentLayerPaths: ApiGenLayerPaths = getLayerPaths('staging');

function setGenerationOutputMode(mode: ApiGenOutputMode) {
  currentOutputMode = mode;
  currentLayerPaths = getLayerPaths(mode);
}

/** PathItemObject에서 실제 연산만 (parameters / servers 등 메타 키 제외) */
const PATH_HTTP_METHODS = [
  'get',
  'put',
  'post',
  'delete',
  'options',
  'head',
  'patch',
  'trace',
] as const;

type PathHttpMethod = (typeof PATH_HTTP_METHODS)[number];

function operationFromPathItem(
  pathItem: OpenAPIV3.PathItemObject,
  method: PathHttpMethod,
): OpenAPIV3.OperationObject | undefined {
  const op = (
    pathItem as Partial<
      Record<
        PathHttpMethod,
        OpenAPIV3.OperationObject | OpenAPIV3.ReferenceObject
      >
    >
  )[method];
  if (!op || typeof op !== 'object') return undefined;
  if ('$ref' in op) return undefined;
  return op;
}

// Todo: 실제 API 명세 URL로 변경
const SPEC_URL = process.env.SPEC_URL as string;

if (!SPEC_URL) {
  throw new Error('SPEC_URL 환경변수가 설정되지 않았습니다.');
}

function isRecord(v: unknown): v is Record<string, unknown> {
  return typeof v === 'object' && v !== null;
}

function formatFetchError(url: string, err: unknown): Error {
  const hint =
    err instanceof TypeError
      ? '네트워크/DNS/SSL 문제이거나 요청이 차단되었을 수 있습니다.'
      : '';
  return new Error(
    `SPEC에서 OpenAPI 명세를 가져오지 못했습니다. ${hint} URL: ${url}`,
    { cause: err },
  );
}

function assertOpenApiDocument(
  spec: unknown,
): asserts spec is OpenAPIV3.Document {
  if (!isRecord(spec)) {
    throw new Error('OpenAPI 명세 파싱 결과가 객체가 아닙니다.');
  }
  if (!('paths' in spec) || spec.paths == null) {
    throw new Error('유효한 OpenAPI 3.x 문서가 아닙니다: paths가 없습니다.');
  }
}

function writeFileOrThrow(filePath: string, content: string, label: string) {
  try {
    fs.writeFileSync(filePath, content);
  } catch (err) {
    throw new Error(`${label}: 파일 쓰기 실패 (${filePath})`, { cause: err });
  }
}

function escapeSingleQuotes(v: string) {
  return v.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
}

/**
 * query param name이 `a.b` 처럼 dot을 포함할 때 TS 문법상 유효하도록
 * 문자열 리터럴 키(`'a.b'`)로 생성합니다.
 */
function toTsPropName(name: string) {
  const isValidIdentifier = /^[A-Za-z_$][A-Za-z0-9_$]*$/.test(name);
  return isValidIdentifier ? name : `'${escapeSingleQuotes(name)}'`;
}

/**
 * Swagger UI / SpringDoc 등에서 숨기거나 "내부용"으로 두는 연산을 생성 대상에서 제외합니다.
 * - OpenAPI `deprecated: true` → API_GEN_SKIP_DEPRECATED=true 일 때만 제외(기본은 포함)
 * - 확장 필드 `x-hidden`, `x-internal`, `hidden` 이 truthy 이면 제외
 * - 경로 접두사 → API_GEN_PATH_PREFIX 가 있으면 해당 경로만 (예: /api)
 */
function shouldIncludeOperation(
  pathUrl: string,
  op: OpenAPIV3.OperationObject,
  pathItem: OpenAPIV3.PathItemObject,
): boolean {
  const prefix = process.env.API_GEN_PATH_PREFIX?.trim();
  if (prefix && !pathUrl.startsWith(prefix)) {
    return false;
  }

  if (
    process.env.API_GEN_SKIP_DEPRECATED === 'true' &&
    op.deprecated === true
  ) {
    return false;
  }

  const opRec = op as Record<string, unknown>;
  const pathRec = pathItem as Record<string, unknown>;

  const hiddenKeys = ['x-hidden', 'x-internal', 'hidden'] as const;
  for (const k of hiddenKeys) {
    if (opRec[k] === true) return false;
    if (pathRec[k] === true) return false;
  }

  return true;
}

// GET 요청이 BLOB 응답인 경우 handleBlob으로 감싸서 반환하도록 엔드 포인트 추가
const BLOB_ENDPOINTS = [
  { method: 'get', url: '/api/ctl/manual' },
  { method: 'post', url: '/api/ctl/export' },
];

/**
 * POST 조회 API — GET과 동일하게 useQuery + 응답 interface(...Form) 생성
 * (body로 필터/검색하는 read-only API)
 */
const QUERY_ENDPOINTS = [
  // 감정분석
  { method: 'post', url: '/api/report/sentiment/voc/segments' },
  { method: 'post', url: '/api/report/sentiment/voc/questions' },
  { method: 'post', url: '/api/report/sentiment/scores/count' },
  // 지수분석 (엑셀 다운로드 blob 제외 → useMutation 유지)
  { method: 'post', url: '/api/report/index/score/total-graph' },
  {
    method: 'post',
    url: '/api/report/index/score/total-graph/by-organization',
  },
  {
    method: 'post',
    url: '/api/report/index/score/total-graph/by-general-office',
  },
  { method: 'post', url: '/api/report/index/score/average-by-banner-items' },
  { method: 'post', url: '/api/report/index/score/answers' },
  { method: 'post', url: '/api/report/index/banner/cross-analysis' },
  // 대시보드
  { method: 'post', url: '/api/report/dashboard/total-satisfaction/average' },
  {
    method: 'post',
    url: '/api/report/dashboard/total-satisfaction/average/by-service-organization',
  },
  {
    method: 'post',
    url: '/api/report/dashboard/total-satisfaction/average/by-organization',
  },
  {
    method: 'post',
    url: '/api/report/dashboard/survey-responses/banner-stats',
  },
  {
    method: 'post',
    url: '/api/report/dashboard/recommendation-score/stats',
  },
  {
    method: 'post',
    url: '/api/report/dashboard/recommendation-experience/top',
  },
  // 카테고리분석
  { method: 'post', url: '/api/report/category/voc/segments/count' },
  { method: 'post', url: '/api/report/category/small-category' },
  { method: 'post', url: '/api/report/category/middle-category' },
  { method: 'post', url: '/api/report/category/large-category' },
  // 창구
  { method: 'post', url: '/api/window/banner' },
  { method: 'post', url: '/api/window/score' },
  // 집배
  { method: 'post', url: '/api/delivery/banner' },
  { method: 'post', url: '/api/delivery/score' },
];

// ⭐ query object 강제 wrapping endpoint -> req 가 있는 query 인데 인식하지 못하는 경우가 있어 생성

// GET 요청 검수용 파일 생성 — ensureSharedApisInfrastructure 에서 blob·current-api 처리

const visitedRefs = new Set<string>();

async function main() {
  const __filename = fileURLToPath(import.meta.url);
  const __dirname = path.dirname(__filename);
  const projectRoot = getProjectRoot(__dirname);

  const outputMode = await resolveGenerationOutputMode();
  setGenerationOutputMode(outputMode);

  if (outputMode === 'staging') {
    console.log(
      '📁 신규 생성 모드 — src/test/apis, src/test/hooks, src/test/interfaces',
    );
  } else {
    console.log(
      '📦 덮어쓰기 모드 — src/apis, src/hooks, src/interfaces (@preserve 병합)',
    );
  }

  ensureSharedApisInfrastructure(fs, projectRoot);

  let spec: unknown;

  try {
    const res = await fetch(SPEC_URL);

    if (!res.ok) {
      const bodyPreview = await res.text().catch(() => '');
      throw new Error(
        `OpenAPI 명세 HTTP 오류: ${res.status} ${res.statusText}${bodyPreview ? ` — ${bodyPreview.slice(0, 300)}` : ''}`,
      );
    }

    spec = await res.json();
  } catch (err) {
    if (err instanceof Error && err.message.startsWith('OpenAPI 명세 HTTP')) {
      throw err;
    }
    throw formatFetchError(SPEC_URL, err);
  }

  assertOpenApiDocument(spec);
  globalSpec = spec;

  ensureSharedApisInfrastructure(fs, projectRoot, {
    specJson: JSON.stringify(spec, null, 2),
  });

  console.log(`✅ ${API_GEN_CURRENT_SPEC} 생성 완료`);

  const { fileMap, orderedTags } = buildFileMapFromSpec(spec);
  const allTags = orderedTags;

  apiGenDiagnostics = new ApiGenDiagnostics();
  requiredPolicy = readRequiredPolicy();
  generatedInterfaceFiles.length = 0;
  validateOpenApiSpec(spec, fileMap, apiGenDiagnostics);

  const { regenerateAll, selectedTags } =
    await resolveTagsToProcess(orderedTags);

  const tagsToProcess = regenerateAll
    ? orderedTags.filter((tag) => fileMap[tag]?.length)
    : selectedTags;

  if (!tagsToProcess.length) {
    console.log('갱신할 카테고리가 없어 종료합니다.');
    return;
  }

  if (regenerateAll) {
    clearMocksDirectory();
    console.log('📦 전체 카테고리 갱신 중...');
  } else {
    console.log(`📦 선택 카테고리 갱신: ${tagsToProcess.join(', ')}`);
  }

  processTags(tagsToProcess, fileMap, allTags);

  const filesToFormat = regenerateAll
    ? collectAllGeneratedLayerFiles(projectRoot)
    : collectLayerFilesForTags(tagsToProcess, projectRoot);

  await formatGeneratedApiLayers(filesToFormat, projectRoot, regenerateAll);

  const interfaceFilesToAudit = regenerateAll
    ? collectAllGeneratedLayerFiles(projectRoot).filter((filePath) =>
        filePath.includes(`${path.sep}interfaces${path.sep}`),
      )
    : generatedInterfaceFiles.filter((filePath) => fs.existsSync(filePath));

  auditGeneratedInterfaces(interfaceFilesToAudit, apiGenDiagnostics);

  const reportDir = path.join(projectRoot, 'src/scripts/api-gen-reports');
  apiGenDiagnostics.writeReport(reportDir);
  apiGenDiagnostics.printSummary();
  apiGenDiagnostics.assertNoBlockingIssues();

  console.log(
    `API / interface generated (${currentOutputMode === 'staging' ? 'src/test' : 'src'})`,
  );
}

/** 생성된 apis / hooks / interfaces에 prettier 적용 */
async function formatGeneratedApiLayers(
  files: string[],
  projectRoot: string,
  regenerateAll: boolean,
) {
  if (files.length === 0) {
    console.log('⚠️ prettier 포맷 대상 파일 없음');
    return;
  }

  console.log(`🎨 prettier 포맷 시작 (${files.length}개 파일)...`);

  const prettierConfig = (await prettier.resolveConfig(projectRoot)) ?? {};

  await Promise.all(
    files.map(async (filePath) => {
      const code = fs.readFileSync(filePath, 'utf-8');
      const formatted = await prettier.format(code, {
        ...prettierConfig,
        filepath: filePath,
      });
      fs.writeFileSync(filePath, formatted, 'utf8');
    }),
  );

  console.log(`✅ prettier 포맷 완료 (${files.length}개 파일)`);

  eslintFixGeneratedLayers(projectRoot, regenerateAll, files);
}

/**
 * IDE 저장 시 적용되는 eslint --fix 와 동일하게 맞춤.
 * (prettier/prettier 규칙 불일치로 빨간줄이 남는 현상 방지)
 */
function eslintFixGeneratedLayers(
  projectRoot: string,
  regenerateAll: boolean,
  files: string[],
) {
  const layerDirs = getGeneratedLayerDirs(currentOutputMode);
  const targets = regenerateAll
    ? layerDirs.join(' ')
    : files
        .map((filePath) => {
          const relative = path
            .relative(projectRoot, filePath)
            .replace(/\\/g, '/');
          return `"${relative}"`;
        })
        .join(' ');

  if (!targets) return;

  console.log('🔧 eslint --fix 시작 (생성 파일)...');

  try {
    execSync(`npx eslint ${targets} --fix`, {
      cwd: projectRoot,
      stdio: 'inherit',
      encoding: 'utf8',
    });
    console.log('✅ eslint --fix 완료');
  } catch {
    console.log(
      '⚠️ eslint --fix 종료 (미해결 경고/에러가 있을 수 있음 — npm run lint 확인)',
    );
  }
}

/** @preserve 선언 제외 3단계 */
function writeFileWithPreserve(filePath: string, newCode: string) {
  if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, pruneUnusedImports(newCode));
    return;
  }

  const oldCode = fs.readFileSync(filePath, 'utf-8');

  const preserveBlocks = extractPreserveBlocks(oldCode);

  // 명세에서 삭제된 API 타입이 import에 남지 않도록 새 코드 기준으로만 import 구성
  let finalCode = mergeImports(newCode);

  preserveBlocks.forEach((block, fnName) => {
    finalCode = replaceFunctionBlock(finalCode, fnName, block);
  });

  finalCode = pruneUnusedImports(finalCode);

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

function isSymbolUsedInCode(symbol: string, body: string): boolean {
  const escaped = symbol.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return new RegExp(`\\b${escaped}\\b`).test(body);
}

/** 생성/보존 코드 본문에서 실제 참조하는 import만 남김 */
function pruneUnusedImports(code: string): string {
  const importStatements = extractImports(code);
  const body = removeImportBlock(code);

  const namedImportMap = new Map<string, Set<string>>();
  const defaultImportMap = new Map<string, string>();

  importStatements.forEach((imp) => {
    const fromMatch = imp.match(/from\s+['"]([^'"]+)['"]/);
    if (!fromMatch) return;

    const importPath = fromMatch[1];

    const namedMatch = imp.match(/import\s*{([\s\S]*?)}\s*from/);

    if (namedMatch) {
      const names = namedMatch[1]
        .split(',')
        .map((v) => v.trim())
        .filter(Boolean)
        .filter((name) => isSymbolUsedInCode(name, body));

      if (!names.length) return;

      if (!namedImportMap.has(importPath)) {
        namedImportMap.set(importPath, new Set());
      }

      names.forEach((name) => {
        namedImportMap.get(importPath)!.add(name);
      });

      return;
    }

    const defaultMatch = imp.match(/import\s+([A-Za-z0-9_]+)\s+from/);

    if (defaultMatch && isSymbolUsedInCode(defaultMatch[1], body)) {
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

  return `${[...defaultImports, ...namedImports].join('\n')}\n\n${body}`;
}

function mergeImports(newCode: string): string {
  const allImports = extractImports(newCode);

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

  const body = removeImportBlock(newCode);

  return `${[...defaultImports, ...namedImports].join('\n')}\n\n${body}`;
}

function extractPreserveBlocks(code: string): Map<string, string> {
  const blocks = new Map<string, string>();

  const blockRegex = /\/\/\s*@preserve-start[\s\S]*?\/\/\s*@preserve-end;?/g;

  let match: RegExpExecArray | null;

  while ((match = blockRegex.exec(code)) !== null) {
    const fullBlock = match[0];
    const fnName = resolvePreserveBlockAnchorName(fullBlock);

    if (fnName) {
      blocks.set(fnName, fullBlock);
    }
  }

  return blocks;
}

/** preserve 블록의 대표 심볼 — hook 은 use* export 우선 */
function resolvePreserveBlockAnchorName(fullBlock: string): string | null {
  const asyncFn = fullBlock.match(
    /export\s+async\s+function\s+([A-Za-z0-9_]+)/,
  );
  if (asyncFn?.[1]) return asyncFn[1];

  const useHooks = [
    ...fullBlock.matchAll(/export\s+const\s+(use[A-Za-z0-9_]+)/g),
  ];
  if (useHooks.length) return useHooks[useHooks.length - 1][1];

  const anyConst = fullBlock.match(/export\s+const\s+([A-Za-z0-9_]+)/);
  if (anyConst?.[1]) return anyConst[1];

  return null;
}

function replaceExportConstBlock(
  code: string,
  constName: string,
  preserveBlock: string,
) {
  const startRegex = new RegExp(`export\\s+const\\s+${constName}\\s*=`);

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

  // hook preserve: export const 구간을 블록 전체로 치환
  return (
    code.slice(0, startIndex) + preserveBlock.trim() + code.slice(endIndex + 1)
  );
}
/** interface 저장 — @preserve 블록 병합 후 defaultXxx 객체 병합 */
function writeInterfaceFile(filePath: string, newCode: string) {
  let finalCode = newCode;

  if (fs.existsSync(filePath)) {
    const oldCode = fs.readFileSync(filePath, 'utf-8');
    finalCode = mergeInterfacePreserveBlocks(oldCode, finalCode);

    if (shouldPreserveDefaults()) {
      const preservedNames = getNamesInsidePreserveBlocks(oldCode);
      const oldDefaults = extractDefaultObjects(oldCode);
      oldDefaults.forEach((oldObj, constName) => {
        // preserve 블록 안 default 는 병합 대상 제외 (중복·req 래핑 유발 방지)
        if (preservedNames.has(constName)) return;
        if (!isValidDefaultObjectLiteral(oldObj)) return;
        finalCode = mergeDefaultObject(finalCode, constName, oldObj);
      });
    }
  }

  fs.writeFileSync(filePath, finalCode);
}
function extractDefaultObjects(code: string): Map<string, string> {
  const map = new Map<string, string>();

  const regex =
    /export const (default[A-Za-z0-9_]+)\s*:\s*[A-Za-z0-9_]+\s*=\s*/g;

  let match: RegExpExecArray | null;

  while ((match = regex.exec(code)) !== null) {
    const constName = match[1];

    const startIndex = match.index + match[0].length;
    const braceStart = code.indexOf('{', startIndex);

    if (braceStart === -1) continue;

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

    const objectBody = code.slice(braceStart, endIndex + 1);

    map.set(constName, objectBody);
  }

  return map;
}
function mergeDefaultObject(
  code: string,
  constName: string,
  oldObject: string,
): string {
  const startRegex = new RegExp(
    `export const ${constName}\\s*:\\s*[A-Za-z0-9_]+\\s*=`,
  );

  const match = startRegex.exec(code);

  if (!match) return code;

  const startIndex = match.index;
  const braceStart = code.indexOf('{', startIndex);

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

  const newObject = code.slice(braceStart, endIndex + 1);
  const mergedObject = mergeObjectFields(newObject, oldObject);

  return code.slice(0, braceStart) + mergedObject + code.slice(endIndex + 1);
}
/**
 * 객체 리터럴 문자열에서 최상위 key: value 쌍 추출 (중첩 객체·배열 보존)
 * 줄 단위 split은 responseFilter 같은 중첩 필드를 flatten 하여 구문 오류를 만든다.
 */
function parseTopLevelObjectLiteral(objText: string): Record<string, string> {
  const map: Record<string, string> = {};
  const trimmed = objText.trim();
  if (!trimmed.startsWith('{') || !trimmed.endsWith('}')) return map;

  const body = trimmed.slice(1, -1);
  let i = 0;

  const skipSeparators = () => {
    while (i < body.length && /[\s,]/.test(body[i])) i++;
  };

  while (i < body.length) {
    skipSeparators();
    if (i >= body.length) break;

    const keyStart = i;
    while (i < body.length && body[i] !== ':') i++;
    if (i >= body.length) break;

    const key = body.slice(keyStart, i).trim();
    i++;

    while (i < body.length && /\s/.test(body[i])) i++;
    if (i >= body.length) break;

    const valueStart = i;
    const ch = body[i];

    if (ch === '{' || ch === '[') {
      const open = ch;
      const close = ch === '{' ? '}' : ']';
      let depth = 0;
      do {
        const c = body[i];
        if (c === '"' || c === "'" || c === '`') {
          const quote = c;
          i++;
          while (i < body.length && body[i] !== quote) {
            if (body[i] === '\\') i++;
            i++;
          }
          i++;
          continue;
        }
        if (c === open) depth++;
        if (c === close) depth--;
        i++;
      } while (depth > 0 && i < body.length);
    } else {
      while (i < body.length && body[i] !== ',') i++;
    }

    const value = body.slice(valueStart, i).trim().replace(/,$/, '');
    map[key] = value;
  }

  return map;
}

function mergeObjectFields(newObject: string, oldObject: string): string {
  const parseObject = (objText: string): Record<string, string> =>
    parseTopLevelObjectLiteral(objText);

  const isDefaultValue = (value: string) =>
    ["''", 'null', '[]', '{}'].includes(value);

  const newMap = parseObject(newObject);
  const oldMap = parseObject(oldObject);

  Object.keys(newMap).forEach((key) => {
    const oldValue = oldMap[key];

    if (!oldValue) return;

    if (!isDefaultValue(oldValue)) {
      newMap[key] = oldValue;
    }
  });

  const lines = Object.entries(newMap).map(
    ([key, value]) => `  ${key}: ${value}`,
  );

  return `{\n${lines.join(',\n')}\n}`;
}

function normalizeTag(tag: string) {
  return tag
    .replace(/[\/\\]/g, '')
    .replace(/\s+/g, '')
    .replace(/API/gi, '')
    .trim();
}

const sanitizeFileName = (name: string) =>
  name
    .replace(/[<>:"/\\|?*]/g, '')
    .replace(/\s+/g, '-')
    .replace(/>/g, '-')
    .trim();

type EndpointEntry = {
  method: string;
  fullUrl: string;
  description: string;
  parameters: OpenAPIV3.ParameterObject[];
  requestBody?: OpenAPIV3.RequestBodyObject;
  responses?: OpenAPIV3.ResponsesObject;
};

const tagSorter = new Intl.Collator('ko', {
  numeric: true,
  sensitivity: 'base',
});

function sortTagsAsc(tags: string[]): string[] {
  return [...tags].sort((a, b) => tagSorter.compare(a, b));
}

function buildFileMapFromSpec(spec: OpenAPIV3.Document): {
  fileMap: Record<string, EndpointEntry[]>;
  orderedTags: string[];
} {
  const fileMap: Record<string, EndpointEntry[]> = {};
  const discoveredTags: string[] = [];
  const orderedPaths = Object.keys(spec.paths);

  orderedPaths.forEach((url) => {
    const pathItem = spec.paths[url];
    if (!pathItem) return;

    PATH_HTTP_METHODS.forEach((method) => {
      const op = operationFromPathItem(pathItem, method);
      if (!op) return;

      if (!shouldIncludeOperation(url, op, pathItem)) return;

      const rawTag = op.tags?.[0] ?? 'default';
      const tag = normalizeTag(rawTag);

      if (!fileMap[tag]) fileMap[tag] = [];

      fileMap[tag].push({
        method,
        fullUrl: url,
        description: op.summary ?? '',
        parameters: (op.parameters ?? []) as OpenAPIV3.ParameterObject[],
        requestBody: op.requestBody as OpenAPIV3.RequestBodyObject | undefined,
        responses: op.responses,
      });

      if (!discoveredTags.includes(tag)) {
        discoveredTags.push(tag);
      }
    });
  });

  const orderedTags = sortTagsAsc(discoveredTags);

  return { fileMap, orderedTags };
}

function promptLine(question: string): Promise<string> {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  return new Promise((resolve) => {
    rl.question(question, (answer) => {
      rl.close();
      resolve(answer.trim());
    });
  });
}

/** 대화형 선택에서 "전체 갱신" 옵션 번호 (카테고리 목록 마지막 + 1) */
function getSelectAllOptionNumber(tagCount: number): number {
  return tagCount + 1;
}

/** 입력이 전체 갱신(마지막 번호·전체·all)인지 판별 */
function isSelectAllInput(input: string, orderedTags: string[]): boolean {
  const allOptionNum = getSelectAllOptionNumber(orderedTags.length);
  const tokens = input
    .split(',')
    .map((v) => v.trim())
    .filter(Boolean);

  if (!tokens.length) return false;

  return tokens.every((token) => {
    const lower = token.toLowerCase();
    return (
      token === String(allOptionNum) ||
      lower === '전체' ||
      lower === 'all' ||
      lower === '전체갱신'
    );
  });
}

/** 대화형·환경변수: 신규 생성(src/test) vs 운영 덮어쓰기 */
async function resolveGenerationOutputMode(): Promise<ApiGenOutputMode> {
  const fromEnv = resolveOutputModeFromEnv();
  if (fromEnv) return fromEnv;

  if (!process.stdin.isTTY) {
    console.log('비대화형 환경: 신규 생성 (src/test)');
    return 'staging';
  }

  console.log('\n생성 방식을 선택하세요:');
  console.log(
    '  1. 신규 생성 — src/test/apis, src/test/hooks, src/test/interfaces',
  );
  console.log(
    '  2. 덮어쓰기 — src/apis, src/hooks, src/interfaces (기존 @preserve 병합)',
  );

  const answer = await promptLine('선택 (1/2, 기본 1): ');

  if (answer === '2' || answer.toLowerCase() === 'overwrite') {
    return 'production';
  }

  return 'staging';
}

/** 비대화형 실행: API_GEN_ALL=y|n, API_GEN_TAGS=카테고리1,카테고리2 */
function resolveTagsFromEnv(orderedTags: string[]): {
  regenerateAll: boolean;
  selectedTags: string[];
} | null {
  const envAll = process.env.API_GEN_ALL?.trim().toLowerCase();
  const envTags = process.env.API_GEN_TAGS?.trim();

  if (!envAll && !envTags) return null;

  if (envTags) {
    return {
      regenerateAll: false,
      selectedTags: resolveTagSelection(envTags, orderedTags),
    };
  }

  if (envAll === 'y' || envAll === 'yes') {
    return { regenerateAll: true, selectedTags: [] };
  }

  if (envAll === 'n' || envAll === 'no') {
    return { regenerateAll: false, selectedTags: [] };
  }

  return null;
}

async function resolveTagsToProcess(orderedTags: string[]): Promise<{
  regenerateAll: boolean;
  selectedTags: string[];
}> {
  const fromEnv = resolveTagsFromEnv(orderedTags);
  if (fromEnv) return fromEnv;

  if (!process.stdin.isTTY) {
    console.log('비대화형 환경: 전체 카테고리 갱신');
    return { regenerateAll: true, selectedTags: [] };
  }

  const allOptionNum = getSelectAllOptionNumber(orderedTags.length);

  console.log('\n갱신할 카테고리를 선택하세요:');
  orderedTags.forEach((tag, index) => {
    console.log(`  ${index + 1}. ${tag}`);
  });
  console.log(`  ${allOptionNum}. 전체 (모든 카테고리 갱신)`);
  console.log('');

  const input = await promptLine(
    `선택 (쉼표 구분, 번호 또는 이름, 전체=${allOptionNum}): `,
  );

  if (isSelectAllInput(input, orderedTags)) {
    return { regenerateAll: true, selectedTags: [] };
  }

  return {
    regenerateAll: false,
    selectedTags: resolveTagSelection(input, orderedTags),
  };
}

function resolveTagSelection(input: string, orderedTags: string[]): string[] {
  const tokens = input
    .split(',')
    .map((v) => v.trim())
    .filter(Boolean);

  if (!tokens.length) return [];

  const selected = new Set<string>();

  tokens.forEach((token) => {
    if (/^\d+$/.test(token)) {
      const index = Number(token) - 1;
      const tag = orderedTags[index];
      if (tag) selected.add(tag);
      else console.warn(`⚠️ 잘못된 번호: ${token}`);
      return;
    }

    const normalizedInput = normalizeTag(token);
    const exact = orderedTags.find(
      (tag) => tag === token || tag === normalizedInput,
    );
    if (exact) {
      selected.add(exact);
      return;
    }

    const partialMatches = orderedTags.filter(
      (tag) => tag.includes(token) || tag.includes(normalizedInput),
    );

    if (partialMatches.length === 1) {
      selected.add(partialMatches[0]);
      return;
    }

    if (partialMatches.length > 1) {
      console.warn(
        `⚠️ "${token}"에 여러 카테고리가 일치합니다: ${partialMatches.join(', ')}`,
      );
      return;
    }

    console.warn(`⚠️ 알 수 없는 카테고리: ${token}`);
  });

  return orderedTags.filter((tag) => selected.has(tag));
}

function clearMocksDirectory() {
  const mocksRoot = `./${currentLayerPaths.mocks}`;
  try {
    fs.rmSync(mocksRoot, { recursive: true, force: true });
  } catch (err) {
    const code =
      err && typeof err === 'object' && 'code' in err
        ? (err as NodeJS.ErrnoException).code
        : undefined;
    if (code !== 'ENOENT') {
      console.warn(
        '기존 mocks 폴더 삭제 중 오류(ENOENT 외):',
        err instanceof Error ? err.message : err,
      );
    }
  }
}

function processTags(
  tags: string[],
  fileMap: Record<string, EndpointEntry[]>,
  allTags: string[],
) {
  tags.forEach((tag) => {
    const endpoints = fileMap[tag];
    if (!endpoints?.length) {
      console.warn(`⚠️ "${tag}" 카테고리에 엔드포인트가 없어 건너뜁니다.`);
      return;
    }

    const interfaceFile = generateCategoryFile(tag, endpoints);
    if (interfaceFile) generatedInterfaceFiles.push(interfaceFile);
    generateHookFiles(tag, endpoints);
    generateMockHandlers(tag, endpoints);
  });

  generateMockWorker(allTags);
}

function collectTsFilesRecursive(dir: string, acc: string[]) {
  if (!fs.existsSync(dir)) return;

  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);

    if (entry.isDirectory()) {
      collectTsFilesRecursive(fullPath, acc);
      continue;
    }

    if (/\.(ts|tsx)$/.test(entry.name) && !entry.name.endsWith('.d.ts')) {
      acc.push(fullPath);
    }
  }
}

function collectAllGeneratedLayerFiles(projectRoot: string): string[] {
  const files: string[] = [];

  getGeneratedLayerDirs(currentOutputMode).forEach((dir) => {
    collectTsFilesRecursive(path.join(projectRoot, dir), files);
  });

  return [...new Set(files)].sort();
}

function collectLayerFilesForTags(
  tags: string[],
  projectRoot: string,
): string[] {
  const files: string[] = [];
  const { apis, interfaces, hooks } = currentLayerPaths;

  tags.forEach((tag) => {
    const safeName = sanitizeFileName(tag);
    const apiFile = path.join(projectRoot, `${apis}/${safeName}.ts`);
    const interfaceFile = path.join(
      projectRoot,
      `${interfaces}/${safeName}.ts`,
    );
    const hooksDir = path.join(projectRoot, `${hooks}/${safeName}`);

    if (fs.existsSync(apiFile)) files.push(apiFile);
    if (fs.existsSync(interfaceFile)) files.push(interfaceFile);
    collectTsFilesRecursive(hooksDir, files);
  });

  return [...new Set(files)].sort();
}

function extractResultSchema(schema: any, endpoint?: string) {
  if (!schema) return null;

  if (schema.$ref) {
    const ref = schema.$ref.replace('#/components/schemas/', '');
    const target = globalSpec.components?.schemas?.[ref];
    return extractResultSchema(target, endpoint);
  }

  const wrapperMode = readResponseWrapperMode();
  const resultProp = schema.properties?.result;

  if (!resultProp) {
    if (
      wrapperMode === 'result' &&
      schema.type === 'object' &&
      schema.properties
    ) {
      apiGenDiagnostics.warn(
        'RESULT_WRAPPER_ASSUMED',
        'result 프로퍼티가 없어 response schema 전체를 사용합니다',
        { endpoint, schemaPath: 'response.result' },
      );
    }
    return schema;
  }

  if (wrapperMode === 'none') return schema;

  if (wrapperMode === 'auto') {
    apiGenDiagnostics.info(
      'RESULT_WRAPPER_ASSUMED',
      'DefaultRes result 래퍼를 unwrap 합니다',
      { endpoint, schemaPath: 'response.result' },
    );
  }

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

/** POST body 조회 API — GET hook·응답 interface 와 동일 패턴 적용 */
function shouldUseQuery(method: string, url: string) {
  return QUERY_ENDPOINTS.some((v) => v.method === method && v.url === url);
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
    const itemArrayType = resolveArrayType(
      schema,
      name,
      'Item',
      new Set(),
      0,
      ctx,
    );
    const itemTypeName = itemArrayType.replace(/\[\]$/, '');

    return {
      isArrayRoot: true,
      itemArrayType,
      itemTypeName,
      typeDef: `export type ${name} = ${itemArrayType};`,
    };
  }

  return {
    isArrayRoot: false,
    body: resolveSchema(schema, name, new Set(), 0, ctx),
  };
}

function getRequestSchema(requestBody: any, endpoint?: string) {
  return getSchemaFromContent(requestBody?.content, {
    prefer: 'json',
    endpoint,
    diagnostics: apiGenDiagnostics,
  });
}

// =============================
// 🔹 [DEFAULT & MOCK GENERATOR]
// =============================

// default 값 생성 함수
function buildDefaultValue(prop: any) {
  // ⭐ file / binary 최우선 처리
  if (prop.format === 'binary' || prop.type === 'file') return 'null';

  if (prop.type === 'array') return '[]';
  if (prop.type === 'integer' || prop.type === 'number') return "''";
  if (prop.type === 'boolean' || prop.type === 'boolean | null') return 'false';
  if (prop.type === 'string') return "''";
  return 'null';
}

/** OpenAPI 스키마를 default 객체 생성용으로 해석 ($ref / allOf 등) */
function resolveSchemaForDefault(
  schema: any,
  stack = new Set<string>(),
): OpenAPIV3.SchemaObject | null {
  if (!schema) return null;

  if (schema.$ref) {
    const ref = schema.$ref.replace('#/components/schemas/', '');
    if (stack.has(ref)) return { type: 'object', properties: {} };
    stack.add(ref);
    const target = globalSpec.components?.schemas?.[ref];
    const resolved = resolveSchemaForDefault(target, stack);
    stack.delete(ref);
    return resolved;
  }

  if (schema.allOf?.length) {
    const properties: Record<string, OpenAPIV3.SchemaObject> = {};
    const required: string[] = [];
    for (const part of schema.allOf) {
      const resolved = resolveSchemaForDefault(part, stack);
      if (resolved?.properties) {
        Object.assign(properties, resolved.properties);
      }
      if (Array.isArray(resolved?.required)) {
        required.push(...resolved.required);
      }
    }
    return { type: 'object', properties, required: [...new Set(required)] };
  }

  if (schema.oneOf?.length) {
    return resolveSchemaForDefault(schema.oneOf[0], stack);
  }
  if (schema.anyOf?.length) {
    return resolveSchemaForDefault(schema.anyOf[0], stack);
  }

  return schema;
}

function isNestedDefaultSchema(prop: any): boolean {
  return !!(
    prop?.$ref ||
    prop?.type === 'object' ||
    prop?.allOf?.length ||
    prop?.oneOf?.length ||
    prop?.anyOf?.length
  );
}

/**
 * default 객체 리터럴 문자열 (중첩 $ref·object 지원)
 * @param depth 루트 export const 기준 들여쓰기 단계 (1 = 최상위 필드 2칸)
 */
function buildDefaultObject(schema: any, depth = 1): string {
  const resolved = resolveSchemaForDefault(schema);
  if (!resolved) return 'null';

  if (resolved.type === 'array') return '[]';

  if (resolved.type !== 'object' && !resolved.properties) {
    return buildDefaultValue(resolved);
  }

  const props = resolved.properties || {};
  if (Object.keys(props).length === 0) return '{}';

  const propIndent = '  '.repeat(depth);
  const closeIndent = '  '.repeat(Math.max(0, depth - 1));

  const lines = Object.entries(props).map(([k, v]: any) => {
    const val = isNestedDefaultSchema(v)
      ? buildDefaultObject(v, depth + 1)
      : buildDefaultValue(v);
    return `${propIndent}${k}: ${val}`;
  });

  return `{\n${lines.join(',\n')}\n${closeIndent}}`;
}

function isValidDefaultObjectLiteral(objText: string): boolean {
  try {
    new Function(`return (${objText})`);
    return true;
  } catch {
    return false;
  }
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
  if (schema.type === 'number' || schema.type === 'integer') return '0';
  if (schema.type === 'boolean') return 'true';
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

  const mockDir = `./${currentLayerPaths.mocks}`;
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
  const mockDir = `./${currentLayerPaths.mocks}`;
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

// import 경로는 운영(src/apis·hooks)과 동일 — promote 시 수정 없음
function generateCategoryFile(tag: string, endpoints: any[]): string {
  let needQs = false;
  let needBlob = false;

  pendingInterfaces.length = 0;
  visitedRefs.clear();
  createdInterfaces.clear();

  const safeName = sanitizeFileName(tag);
  const { apis, interfaces } = currentLayerPaths;
  const apiFile = `./${apis}/${safeName}.ts`;
  const interfaceFile = path.resolve(`./${interfaces}/${safeName}.ts`);
  fs.mkdirSync(`./${apis}`, { recursive: true });
  fs.mkdirSync(`./${interfaces}`, { recursive: true });

  let apiCode = `
import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';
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
    if (isBlob) needBlob = true;

    const isMultipart = isMultipartRequest(ep.requestBody);

    const endpointLabel = `${ep.method.toUpperCase()} ${ep.fullUrl}`;

    const reqSchema = isMultipart
      ? getSchemaFromContent(ep.requestBody?.content, {
          prefer: 'multipart',
          endpoint: endpointLabel,
          diagnostics: apiGenDiagnostics,
        })
      : getRequestSchema(ep.requestBody, endpointLabel);
    const responses = ep.responses ?? {};

    const successStatus = Object.keys(responses).find((code) =>
      code.startsWith('2'),
    );

    const resContent =
      successStatus !== undefined ? responses[successStatus]?.content : null;

    const firstResType = resContent
      ? pickPreferredContentType(resContent, {
          prefer: 'json',
          endpoint: endpointLabel,
          diagnostics: apiGenDiagnostics,
        })
      : null;

    const resSchema = firstResType ? resContent[firstResType]?.schema : null;

    const reqBody = resolveRootSchema(reqSchema, reqName, 'request');

    const resultSchema =
      extractResultSchema(resSchema, endpointLabel) ?? resSchema;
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
        if (!p.schema) {
          apiGenDiagnostics.error(
            'MISSING_PARAM_SCHEMA',
            `query parameter "${p.name}" 에 schema 가 없습니다`,
            { endpoint: endpointLabel, schemaPath: `parameters.${p.name}` },
          );
          return '';
        }

        if (p.schema.$ref) {
          const ref = p.schema.$ref.replace('#/components/schemas/', '');
          const target = globalSpec.components?.schemas?.[ref];
          return resolveSchema(target, reqName, new Set(), 0, 'request');
        }

        if (p.schema.type === 'object') {
          return resolveSchema(p.schema, reqName, new Set(), 0, 'request');
        }

        const propName = toTsPropName(String(p.name));
        return `  ${propName}${p.required ? '' : '?'}: ${mapType(p.schema, 'request')};`;
      })
      .filter(Boolean)
      .join('\n');

    const isArrayRootWithPath = reqBody.isArrayRoot && pathParams.length > 0;

    if (reqBody.isArrayRoot) {
      if (isArrayRootWithPath) {
        interfaceCode += `
/**
 * ${ep.description ?? ''} - 요청
 * ${ep.method.toUpperCase()} ${ep.fullUrl}
 * (request body: array, path: ${pathParams.map((p: any) => p.name).join(', ')})
 */
export interface ${reqName} {
${pathParams.map((p: any) => `  ${p.name}: string | number | null;`).join('\n')}
  items: ${reqBody.itemTypeName}[];
}
`;
      } else {
        interfaceCode += `
/**
 * ${ep.description ?? ''} - 요청
 * ${ep.method.toUpperCase()} ${ep.fullUrl}
 */
${reqBody.typeDef}
`;
      }
    } else {
      interfaceCode += `
/**
 * ${ep.description ?? ''} - 요청
 * ${ep.method.toUpperCase()} ${ep.fullUrl}
 */
export interface ${reqName} {
${pathParams.map((p: any) => `  ${p.name}: string | number | null;`).join('\n')}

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
        queryFields.push(
          resolveSchema(target, reqName, new Set(), 0, 'request'),
        );
        return;
      }

      if (p.schema.type === 'object') {
        queryFields.push(
          resolveSchema(p.schema, reqName, new Set(), 0, 'request'),
        );
        return;
      }

      const propName = toTsPropName(String(p.name));
      queryFields.push(`  ${propName}?: ${mapType(p.schema, 'request')};`);
    });

    // path
    pathParams.forEach((p: any) => {
      if (!defaultKeySet.has(p.name)) {
        defaultKeySet.add(p.name);
        defaultFields.push(`  ${p.name}: ''`);
      }
    });

    // ⭐ query default 처리 — object/$ref 는 interface 와 동일하게 필드 평탄화
    if (queryParams.length) {
      const queryDefaults: Array<{ rawKey: string; line: string }> = [];

      const appendFlattenedQueryDefaults = (
        schema: any,
        keyPrefix?: string,
      ) => {
        const resolved = resolveSchemaForDefault(schema);
        if (!resolved?.properties) return false;

        Object.entries(resolved.properties).forEach(([key, value]: any) => {
          const rawKey = keyPrefix ? `${keyPrefix}.${key}` : key;
          if (defaultKeySet.has(rawKey)) return;

          defaultKeySet.add(rawKey);
          const propName = toTsPropName(key);
          defaultFields.push(
            `  ${propName}: ${
              isNestedDefaultSchema(value)
                ? buildDefaultObject(value, 2)
                : buildDefaultValue(value)
            }`,
          );
        });

        return true;
      };

      queryParams.forEach((p: any) => {
        if (!p.schema) return;

        const rawKey = String(p.name);
        const propName = toTsPropName(rawKey);

        if (p.schema.$ref) {
          const ref = p.schema.$ref.replace('#/components/schemas/', '');
          const target = globalSpec.components?.schemas?.[ref];

          if (appendFlattenedQueryDefaults(target, rawKey)) return;

          const obj = buildDefaultObject(target, 2);
          if (!defaultKeySet.has(rawKey)) {
            defaultKeySet.add(rawKey);
            defaultFields.push(`  ${propName}: ${obj}`);
          }
          return;
        }

        if (p.schema.type === 'object') {
          if (appendFlattenedQueryDefaults(p.schema, rawKey)) return;

          const obj = buildDefaultObject(p.schema, 2);
          if (!defaultKeySet.has(rawKey)) {
            defaultKeySet.add(rawKey);
            defaultFields.push(`  ${propName}: ${obj}`);
          }
          return;
        }

        queryDefaults.push({
          rawKey,
          line: `  ${propName}: ${buildDefaultValue(p.schema)}`,
        });
      });

      queryDefaults.forEach(({ rawKey, line }) => {
        if (!defaultKeySet.has(rawKey)) {
          defaultKeySet.add(rawKey);
          defaultFields.push(line);
        }
      });
    }

    // body
    // ⭐ requestBody $ref resolve 후 default 생성
    const resolvedReqSchema = (() => {
      if (!reqSchema) return null;

      if ('$ref' in reqSchema && typeof reqSchema.$ref === 'string') {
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

    // if (resolvedReqSchema?.type === 'object') {
    //   const obj = buildDefaultObject(resolvedReqSchema);

    //   defaultFields.push(
    //     ...obj
    //       .replace(/^{|}$/g, '')
    //       .split('\n')
    //       .filter(Boolean)
    //       .map((l) => l.trim()),
    //   );
    // }
    const resolvedBodySchema = resolveSchemaForDefault(resolvedReqSchema);
    if (resolvedBodySchema?.properties) {
      Object.entries(resolvedBodySchema.properties).forEach(
        ([key, value]: any) => {
          if (defaultKeySet.has(key)) return;
          defaultKeySet.add(key);
          defaultFields.push(
            `  ${key}: ${
              isNestedDefaultSchema(value)
                ? buildDefaultObject(value, 2)
                : buildDefaultValue(value)
            }`,
          );
        },
      );
    }

    if (isArrayRootWithPath) {
      interfaceCode += `
export const default${reqName}: ${reqName} = {
${pathParams.map((p: any) => `  ${p.name}: ''`).join(',\n')},
  items: [],
};
`;
    } else if (!reqBody.isArrayRoot && defaultFields.length) {
      interfaceCode += `
export const default${reqName}: ${reqName} = {
${defaultFields.map((v) => v.replace(/,+$/, '')).join(',\n')},
};
`;
    }

    if (
      (ep.method === 'get' || shouldUseQuery(ep.method, ep.fullUrl)) &&
      resultSchema
    ) {
      // ⭐ 배열이면 items만 꺼내서 interface 생성
      const targetSchema =
        resultSchema.type === 'array' ? resultSchema.items : resultSchema;

      const resolved = resolveSchema(targetSchema, resName);

      if (!resolved.trim()) {
        apiGenDiagnostics.warn(
          'EMPTY_INTERFACE',
          `${resName} 응답 interface body 가 비어 있습니다`,
          { endpoint: endpointLabel, schemaPath: resName },
        );
      }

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
    const requestPayload =
      isArrayRootWithPath && useBody ? 'data?.items' : payload;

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
  ${requestPayload},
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

  // 중첩 interface — 부모 Form 직후 배치 (@preserve 마커는 수동 추가 시에만 병합)
  interfaceCode = assemblePendingInterfaces(interfaceCode, pendingInterfaces);
  if (needQs) {
    apiCode = `import qs from 'qs';\n` + apiCode;
  }

  if (needBlob) {
    apiCode = apiCode.replace(
      "import { baseApi } from '../common/utils/axiosConfig';",
      `import { baseApi } from '../common/utils/axiosConfig';
import { handleBlob } from './util/blob';`,
    );
  }

  const uniqueTypes = importTypes.filter((v, i, arr) => arr.indexOf(v) === i);

  apiCode =
    `
import { ${uniqueTypes.join(', ')} } from '../interfaces/${safeName}';
` + apiCode;

  const interfaceImportPrefix = `import dayjs from 'dayjs';\n\n`;

  const finalInterfaceCode = interfaceCode.startsWith(
    `import dayjs from 'dayjs';`,
  )
    ? interfaceCode
    : interfaceImportPrefix + interfaceCode;

  // fs.writeFileSync(apiFile, apiCode);
  writeFileWithPreserve(apiFile, apiCode);
  // fs.writeFileSync(interfaceFile, interfaceCode);
  writeInterfaceFile(interfaceFile, finalInterfaceCode);
  return interfaceFile;
}

function fallbackUnresolvedType(label = 'schema'): string {
  apiGenDiagnostics.warn(
    'IMPLICIT_ANY',
    `${label} 타입을 resolve 하지 못했습니다`,
  );
  return apiGenDiagnostics.failOnAny || apiGenDiagnostics.strict
    ? 'never'
    : 'unknown';
}

function resolveBranchType(
  schema: any,
  parentName?: string,
  key?: string,
  stack: Set<string> = new Set(),
  depth = 0,
  ctx: TypeContext = 'response',
): string {
  if (!schema) return fallbackUnresolvedType('branch');

  if (schema.$ref) {
    const ref = schema.$ref.replace('#/components/schemas/', '');
    const childName =
      parentName && key ? `${parentName}${capitalize(key)}` : capitalize(ref);
    const target = globalSpec.components?.schemas?.[ref];

    if (!target) {
      apiGenDiagnostics.error(
        'UNRESOLVED_REF',
        `components.schemas.${ref} 를 찾을 수 없습니다`,
        { schemaPath: ref },
      );
      return fallbackUnresolvedType(ref);
    }

    const targetSchema = target as OpenAPIV3.SchemaObject;
    if (targetSchema.type === 'object' || targetSchema.properties) {
      const body = resolveSchema(
        targetSchema,
        childName,
        stack,
        depth + 1,
        ctx,
      );
      pushPendingInterface(childName, body);
      return childName;
    }

    return mapType(target, ctx);
  }

  if (schema.oneOf?.length || schema.anyOf?.length) {
    const branches = schema.oneOf ?? schema.anyOf;
    if (!schema.discriminator) {
      apiGenDiagnostics.warn(
        'UNSUPPORTED_COMPOSITION',
        `discriminator 없는 composition(${branches.length}) — union 으로 단순화`,
        { schemaPath: parentName },
      );
    }
    return branches
      .map((branch: any) =>
        resolveBranchType(branch, parentName, key, stack, depth + 1, ctx),
      )
      .join(' | ');
  }

  if (schema.type === 'object' || schema.properties) {
    const childName = `${parentName}${capitalize(key || 'Nested')}`;
    const body = resolveSchema(schema, childName, stack, depth + 1, ctx);

    if (!createdInterfaces.has(childName)) {
      pushPendingInterface(childName, body);
    }

    return childName;
  }

  if (schema.type === 'array') {
    return resolveArrayType(schema, parentName, key, stack, depth, ctx);
  }

  return mapType(schema, ctx);
}

function resolveArrayType(
  prop: any,
  parentName?: string,
  key?: string,
  stack: Set<string> = new Set(),
  depth = 0,
  ctx: TypeContext = 'response', // ⭐ 추가
): string {
  if (!prop || depth > 10) return `${fallbackUnresolvedType('array')}[]`;

  const items = prop.items;
  if (!items) {
    apiGenDiagnostics.warn(
      'ARRAY_WITHOUT_ITEMS',
      'array schema에 items 가 없습니다',
      { schemaPath: parentName },
    );
    return `${fallbackUnresolvedType('array-items')}[]`;
  }

  const interfaceName = `${parentName}${capitalize(key || 'List')}`;

  // ⭐ primitive array
  if (!items.$ref && items.type !== 'object' && items.type !== 'array') {
    return `${mapType(items, ctx)}[]`;
  }

  // ⭐ ref array
  if (items.$ref) {
    const ref = items.$ref.replace('#/components/schemas/', '');

    if (stack.has(ref)) {
      apiGenDiagnostics.warn('CIRCULAR_REF', `순환 참조 array ref: ${ref}`, {
        schemaPath: ref,
      });
      return `${fallbackUnresolvedType(ref)}[]`;
    }

    stack.add(ref);

    const target = globalSpec.components?.schemas?.[ref];
    if (!target) {
      apiGenDiagnostics.error(
        'UNRESOLVED_REF',
        `components.schemas.${ref} 를 찾을 수 없습니다`,
        { schemaPath: ref },
      );
      return `${fallbackUnresolvedType(ref)}[]`;
    }

    const body = resolveSchema(
      target,
      interfaceName,
      new Set(stack),
      depth + 1,
      ctx,
    );

    if (!createdInterfaces.has(interfaceName)) {
      pushPendingInterface(interfaceName, body);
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
      pushPendingInterface(interfaceName, body);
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

  return `${fallbackUnresolvedType('array')}[]`;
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

  if (schema.oneOf?.length) {
    if (!schema.discriminator) {
      apiGenDiagnostics.warn(
        'UNSUPPORTED_COMPOSITION',
        `oneOf(${schema.oneOf.length}) discriminator 없음 — union 으로 단순화`,
        { schemaPath: parentName },
      );
    }
    return schema.oneOf
      .map((branch: any) =>
        resolveBranchType(branch, parentName, 'Branch', stack, depth, ctx),
      )
      .join(' | ');
  }

  if (schema.anyOf?.length) {
    if (!schema.discriminator) {
      apiGenDiagnostics.warn(
        'UNSUPPORTED_COMPOSITION',
        `anyOf(${schema.anyOf.length}) discriminator 없음 — union 으로 단순화`,
        { schemaPath: parentName },
      );
    }
    return schema.anyOf
      .map((branch: any) =>
        resolveBranchType(branch, parentName, 'Branch', stack, depth, ctx),
      )
      .join(' | ');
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
    if (!target) {
      apiGenDiagnostics.error(
        'UNRESOLVED_REF',
        `components.schemas.${ref} 를 찾을 수 없습니다`,
        { schemaPath: ref },
      );
      return '';
    }
    return resolveSchema(target, parentName, new Set(stack), depth + 1, ctx);
  }

  if (schema.type === 'object') {
    return Object.entries(schema.properties || {})
      .map(([key, value]: any) => {
        const isRequired = isPropertyRequired(schema, key, requiredPolicy);
        const optional = isRequired ? '' : '?';

        if (value.oneOf?.length || value.anyOf?.length) {
          const unionType = resolveBranchType(
            value,
            parentName,
            key,
            stack,
            depth + 1,
            ctx,
          );
          return `  ${key}${optional}: ${unionType};`;
        }

        if (value.$ref) {
          const ref = value.$ref.replace('#/components/schemas/', '');
          const childName = `${parentName}${capitalize(key)}`;
          visitedRefs.add(ref);

          const target = globalSpec.components?.schemas?.[ref];
          const body = resolveSchema(target, childName, stack, depth + 1, ctx);

          if (!createdInterfaces.has(childName)) {
            pushPendingInterface(childName, body);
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
            pushPendingInterface(childName, body);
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
  if (prop.format === 'binary') return 'File | null';

  if (prop.$ref) {
    return prop.$ref.replace('#/components/schemas/', '');
  }

  let baseType: string;

  switch (prop.type) {
    case 'integer':
    case 'number':
      baseType = ctx === 'request' ? 'string' : 'number';
      break;

    case 'string':
      baseType = 'string';
      break;

    case 'boolean':
      baseType = ctx === 'request' ? 'boolean | string' : 'boolean';
      break;

    case 'array': {
      const itemType = mapType(prop.items, ctx);

      // 이미 union이면 괄호 처리
      const wrapped = itemType.includes('|')
        ? `(${itemType})[]`
        : `${itemType}[]`;

      return wrapped;
    }

    case 'object':
      return 'Record<string, any>';

    case 'file':
      return 'File | Blob | null';

    default:
      apiGenDiagnostics.warn(
        'IMPLICIT_ANY',
        `매핑 불가 schema (type=${String(prop?.type ?? 'none')})`,
        { schemaPath: String(prop?.$ref ?? 'inline') },
      );
      return apiGenDiagnostics.failOnAny || apiGenDiagnostics.strict
        ? 'never'
        : 'unknown';
  }

  if (ctx === 'request') {
    return baseType;
  }

  if (prop.nullable) {
    return `${baseType} | null`;
  }

  return baseType;
}

// 훅 생성 로직
function generateHookFiles(tag: string, endpoints: any[]) {
  const safeName = sanitizeFileName(tag);
  const baseDir = `./${currentLayerPaths.hooks}/${safeName}`;

  fs.mkdirSync(baseDir, { recursive: true });

  endpoints.forEach((ep) => {
    const fnName = buildApiFunctionName(ep.method, ep.fullUrl); // getBoard
    const hookName = `use${capitalize(fnName)}`; // useGetBoard
    const baseName = buildInterfaceName(ep.method, ep.fullUrl);

    const reqName = `${baseName}ApiForm`;

    const filePath = `${baseDir}/${hookName}.ts`;

    const isQueryHook =
      ep.method === 'get' || shouldUseQuery(ep.method, ep.fullUrl);

    const params = [
      ...ep.parameters.filter((p: any) => p.in === 'query'),
      ...ep.parameters.filter((p: any) => p.in === 'path'),
    ];

    const code = isQueryHook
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
  if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, newCode);
    return;
  }

  const oldCode = fs.readFileSync(filePath, 'utf-8');
  const preserveBlocks = extractPreserveBlocks(oldCode);

  if (!preserveBlocks.size) {
    fs.writeFileSync(filePath, newCode);
    return;
  }

  let finalCode = newCode;

  preserveBlocks.forEach((block, name) => {
    finalCode = replaceExportConstBlock(finalCode, name, block);
  });

  fs.writeFileSync(filePath, finalCode);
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
  const enabledCondition = buildEnabledCondition(params, method);

  return `
import { useQuery } from '@tanstack/react-query';
import { ${reqName} } from '../../interfaces/${tag}';
import { ${fnName}Api } from '../../apis/${tag}';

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
import { ${reqName} } from '../../interfaces/${tag}';
import { ${fnName}Api } from '../../apis/${tag}';
import { useModal } from '../../common/hooks/useModal';
import useGoToNavigation from '../../common/hooks/useGoToNavigation';


/**
 * ${description || ''}
 * ${method.toUpperCase()} ${url}
 * Hook: ${hookName}
 */
export const ${hookName} = (depth: number = 8) => {
  const qc = useQueryClient();
  const { handleModal, resetModal, alertModal, errorModal } = useModal();
  const { goToNavigation } = useGoToNavigation();

  return useMutation({
    mutationFn: (data?: ${reqName}) => ${fnName}Api(data),

    onSuccess: (res) => {
        // qc.invalidateQueries({ queryKey: [''] });
        alertModal(res?.data?.message ?? '', depth);
    },
    onError: (err: any) => {
      errorModal(err?.data?.message ?? '에러가 발생했습니다.', depth);
    },
  });
};
`;
}
function buildEnabledCondition(params: any[], method: string) {
  const requiredParams = params.filter((p) => p.required);

  // query/path 없는 GET (예: 사용자 목록) — useXxx() 무인자 호출 허용
  if (method === 'get' && params.length === 0) {
    return 'true';
  }

  if (!requiredParams.length) return '!!data';

  const checks = requiredParams
    .map((p) => `!!${toEnabledAccessor(String(p.name))}`)
    .join(' && ');

  return `!!data && (${checks})`;
}

main().catch((err: unknown) => {
  console.error('\n❌ generate-api-layer 실패\n');
  if (err instanceof Error) {
    console.error(err.message);
    if (err.cause !== undefined) {
      console.error('원인:', err.cause);
    }
    if (err.stack) console.error(err.stack);
  } else {
    console.error(err);
  }
  process.exitCode = 1;
});
