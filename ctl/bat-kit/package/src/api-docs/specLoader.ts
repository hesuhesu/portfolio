import fs from 'fs';
import path from 'path';
import type { OpenAPIV3 } from 'openapi-types';

import { KIT_DIR_NAME } from '../configLoader.js';

function isRecord(v: unknown): v is Record<string, unknown> {
  return typeof v === 'object' && v !== null;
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

async function fetchSpecFromUrl(url: string): Promise<OpenAPIV3.Document> {
  const res = await fetch(url);

  if (!res.ok) {
    const bodyPreview = await res.text().catch(() => '');
    throw new Error(
      `OpenAPI 명세 HTTP 오류: ${res.status} ${res.statusText}${bodyPreview ? ` — ${bodyPreview.slice(0, 300)}` : ''}`,
    );
  }

  const spec: unknown = await res.json();
  assertOpenApiDocument(spec);
  return spec;
}

function loadSpecFromFile(filePath: string): OpenAPIV3.Document {
  if (!fs.existsSync(filePath)) {
    throw new Error(`OpenAPI 로컬 파일이 없습니다: ${filePath}`);
  }

  const raw = fs.readFileSync(filePath, 'utf-8');
  const spec: unknown = JSON.parse(raw);
  assertOpenApiDocument(spec);
  return spec;
}

export type SpecLoadContext = {
  specUrl: string;
  openApiSnapshotPath: string;
  openApiCachePath: string;
};

/** provider options 에서 OpenAPI 로드 경로를 조립합니다. */
export function resolveSpecLoadContext(
  projectRoot: string,
  options: Record<string, unknown>,
): SpecLoadContext {
  const specUrl = String(options.specUrl ?? '').trim();
  const frontendRoot =
    typeof options.frontendRoot === 'string' ? options.frontendRoot.trim() : '';

  const snapshotFromOptions = options.openApiSnapshotPath;
  let openApiSnapshotPath = '';
  if (typeof snapshotFromOptions === 'string' && snapshotFromOptions.trim()) {
    openApiSnapshotPath = path.isAbsolute(snapshotFromOptions)
      ? snapshotFromOptions
      : path.resolve(projectRoot, snapshotFromOptions);
  } else if (frontendRoot) {
    openApiSnapshotPath = path.join(frontendRoot, 'src/apis/current-api.json');
  }

  const openApiCachePath = path.join(
    projectRoot,
    KIT_DIR_NAME,
    '.cache',
    'current-api.json',
  );

  return { specUrl, openApiSnapshotPath, openApiCachePath };
}

export type SpecLoadResult = {
  spec: OpenAPIV3.Document;
  source: 'remote' | 'local-snapshot' | 'local-cache';
};

export function formatSpecSourceLabel(
  source: SpecLoadResult['source'],
  specUrl?: string,
): string {
  if (source === 'remote') {
    return specUrl ? `specUrl (${specUrl})` : 'specUrl (config)';
  }
  if (source === 'local-snapshot') {
    return 'openApiSnapshot (local file)';
  }
  return 'bat-kit cache';
}

export async function loadOpenApiSpec(
  ctx: SpecLoadContext,
): Promise<SpecLoadResult> {
  if (ctx.specUrl) {
    try {
      const spec = await fetchSpecFromUrl(ctx.specUrl);
      fs.mkdirSync(path.dirname(ctx.openApiCachePath), { recursive: true });
      fs.writeFileSync(
        ctx.openApiCachePath,
        JSON.stringify(spec, null, 2),
        'utf-8',
      );
      console.log(`✅ OpenAPI 명세 fetch 완료 (${ctx.specUrl})`);
      console.log(`✅ 캐시 저장: ${ctx.openApiCachePath}`);
      return { spec, source: 'remote' };
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      console.warn(`⚠️  specUrl fetch 실패: ${message}`);
    }
  }

  if (ctx.openApiSnapshotPath && fs.existsSync(ctx.openApiSnapshotPath)) {
    console.log(`ℹ️  로컬 스냅샷 사용: ${ctx.openApiSnapshotPath}`);
    return {
      spec: loadSpecFromFile(ctx.openApiSnapshotPath),
      source: 'local-snapshot',
    };
  }

  if (fs.existsSync(ctx.openApiCachePath)) {
    console.log(`ℹ️  kit 캐시 사용: ${ctx.openApiCachePath}`);
    return {
      spec: loadSpecFromFile(ctx.openApiCachePath),
      source: 'local-cache',
    };
  }

  const hints = [
    'doc-generation.config.json 에 specUrl 을 설정하거나',
    ctx.openApiSnapshotPath
      ? `로컬 파일을 준비하세요: ${ctx.openApiSnapshotPath}`
      : 'openApiSnapshotPath 를 지정하세요',
  ];

  throw new Error(`OpenAPI 명세를 불러올 수 없습니다. ${hints.join(' · ')}`);
}
