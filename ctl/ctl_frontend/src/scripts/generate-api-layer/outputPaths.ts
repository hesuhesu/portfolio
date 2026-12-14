import path from 'path';

/**
 * @file API 레이어 생성기 출력 경로 (staging)
 *
 * - 생성 출력: `src/test/{apis,interfaces,hooks,mocks}` (폴더 구조는 운영과 동일)
 * - import 경로: **운영 위치(`src/apis`, `src/hooks`)와 동일** — promote 시 수정 없음
 * - `current-api.json`: `src/apis` (check-api-diff 등 스크립트 공유)
 * - `util/blob.ts`: `src/apis` + `src/test/apis` 양쪽 (동일 내용, `./util/blob` import 유지)
 */

export const API_GEN_OUTPUT_ROOT = 'src/test';

/** 운영 API 루트 — current-api.json·blob 스크립트 기준 */
export const API_SHARED_APIS_ROOT = 'src/apis';

export const API_GEN_LAYER = {
  apis: `${API_GEN_OUTPUT_ROOT}/apis`,
  interfaces: `${API_GEN_OUTPUT_ROOT}/interfaces`,
  hooks: `${API_GEN_OUTPUT_ROOT}/hooks`,
  mocks: `${API_GEN_OUTPUT_ROOT}/mocks`,
} as const;

export const API_GEN_CURRENT_SPEC = `${API_SHARED_APIS_ROOT}/current-api.json`;

export const API_SHARED_BLOB_UTIL = `${API_SHARED_APIS_ROOT}/util/blob.ts`;

export const API_TEST_BLOB_UTIL = `${API_GEN_LAYER.apis}/util/blob.ts`;

/**
 * 아래 import 상수는 `src/apis/*.ts`, `src/hooks/{tag}/*.ts` 기준과 동일.
 * `src/test`에 생성해도 promote 후 경로 변경이 필요 없도록 유지한다.
 */
export const IMPORT_COMMON_FROM_APIS = '../common';
export const IMPORT_INTERFACES_FROM_APIS = '../interfaces';
export const IMPORT_BLOB_FROM_APIS = './util/blob';

export const IMPORT_COMMON_FROM_HOOKS = '../../../common';
export const IMPORT_INTERFACES_FROM_HOOKS = '../../interfaces';
export const IMPORT_APIS_FROM_HOOKS = '../../apis';

export const PRODUCTION_LAYER = {
  apis: 'src/apis',
  interfaces: 'src/interfaces',
  hooks: 'src/hooks',
  mocks: 'src/mocks',
} as const;

export type ApiGenOutputMode = 'staging' | 'production';

export type ApiGenLayerPaths = {
  apis: string;
  interfaces: string;
  hooks: string;
  mocks: string;
};

/** 신규 생성(staging) vs 운영 덮어쓰기(production) 출력 루트 */
export function getLayerPaths(mode: ApiGenOutputMode): ApiGenLayerPaths {
  return mode === 'production' ? { ...PRODUCTION_LAYER } : { ...API_GEN_LAYER };
}

export function getGeneratedLayerDirs(mode: ApiGenOutputMode): string[] {
  const layers = getLayerPaths(mode);
  return [layers.apis, layers.hooks, layers.interfaces];
}

export const GENERATED_LAYER_DIRS = getGeneratedLayerDirs('staging');

const BLOB_UTIL_SOURCE = `export async function handleBlob(res: any): Promise<Blob> {
  const contentType = res.headers?.['content-type'];

  if (contentType?.includes('application/json')) {
    const text = await res.data.text();
    throw JSON.parse(text);
  }

  return res.data;
}
`;

export function getProjectRoot(scriptDir: string): string {
  return path.resolve(scriptDir, '../..');
}

export function resolveProjectPath(
  projectRoot: string,
  relativePath: string,
): string {
  return path.join(projectRoot, relativePath);
}

type FsLike = {
  mkdirSync: (dir: string, options: { recursive: boolean }) => void;
  existsSync: (filePath: string) => boolean;
  writeFileSync: (filePath: string, content: string) => void;
};

export function ensureApiGenOutputDirectories(fs: FsLike, projectRoot: string) {
  Object.values(API_GEN_LAYER).forEach((dir) => {
    fs.mkdirSync(resolveProjectPath(projectRoot, dir), { recursive: true });
  });
  fs.mkdirSync(resolveProjectPath(projectRoot, API_SHARED_APIS_ROOT), {
    recursive: true,
  });
  fs.mkdirSync(
    resolveProjectPath(projectRoot, `${API_SHARED_APIS_ROOT}/util`),
    { recursive: true },
  );
  fs.mkdirSync(resolveProjectPath(projectRoot, `${API_GEN_LAYER.apis}/util`), {
    recursive: true,
  });
}

function writeBlobUtilIfMissing(
  fs: FsLike,
  projectRoot: string,
  relativePath: string,
) {
  const blobPath = resolveProjectPath(projectRoot, relativePath);
  if (!fs.existsSync(blobPath)) {
    fs.writeFileSync(blobPath, BLOB_UTIL_SOURCE);
  }
}

/** blob.ts(운영·test) → current-api.json 순으로 선행 생성 */
/** 비대화형: API_GEN_MODE=staging|new|test 또는 production|overwrite */
export function resolveOutputModeFromEnv(): ApiGenOutputMode | null {
  const raw = process.env.API_GEN_MODE?.trim().toLowerCase();
  if (!raw) return null;

  if (['staging', 'new', 'test', 'src/test'].includes(raw)) {
    return 'staging';
  }

  if (['production', 'overwrite', 'prod', 'src'].includes(raw)) {
    return 'production';
  }

  return null;
}

export function ensureSharedApisInfrastructure(
  fs: FsLike,
  projectRoot: string,
  options?: { specJson?: string },
) {
  ensureApiGenOutputDirectories(fs, projectRoot);

  writeBlobUtilIfMissing(fs, projectRoot, API_SHARED_BLOB_UTIL);
  writeBlobUtilIfMissing(fs, projectRoot, API_TEST_BLOB_UTIL);

  if (options?.specJson !== undefined) {
    const currentPath = resolveProjectPath(projectRoot, API_GEN_CURRENT_SPEC);
    fs.writeFileSync(currentPath, options.specJson);
  }
}
