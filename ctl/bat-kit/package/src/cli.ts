import fs from 'fs';
import path from 'path';

import {
  loadDocGenerationConfig,
  resolveEnabledProviders,
  resolveProjectRoot,
} from './configLoader.js';
import { getProjectStructure } from './projectStructureDetector.js';
import { runInit } from './init.js';
import type { PortalDocEntry } from './portal/renderPortalHtml.js';
import { filterPortalHtmlEntries } from './portal/renderPortalHtml.js';
import type { DocDiscoveryResult, DocOutput } from './types.js';

type RunOptions = {
  projectRoot: string;
  outDir: string;
  providerIds: string[] | 'all';
  discoverOnly: boolean;
  listOnly: boolean;
  specUrl?: string;
};

const PROVIDER_ALIASES: Record<string, string> = {
  a: 'api',
  api: 'api',
  b: 'erd',
  erd: 'erd',
  c: 'table',
  table: 'table',
  d: 'tech',
  tech: 'tech',
  f: 'error',
  error: 'error',
  g: 'screen',
  screen: 'screen',
  h: 'env',
  env: 'env',
  i: 'deploy',
  deploy: 'deploy',
  j: 'api-diff',
  'api-diff': 'api-diff',
  diff: 'api-diff',
  k: 'portal',
  portal: 'portal',
  l: 'stack',
  stack: 'stack',
  m: 'hooks',
  hooks: 'hooks',
  n: 'api-coverage',
  'api-coverage': 'api-coverage',
  coverage: 'api-coverage',
  o: 'mapper-spec',
  'mapper-spec': 'mapper-spec',
  mapper: 'mapper-spec',
  e: 'all',
  all: 'all',
};

function sortProvidersForGeneration<T extends { provider: { id: string } }>(
  providers: T[],
): T[] {
  return [...providers].sort((a, b) => {
    if (a.provider.id === 'portal') return 1;
    if (b.provider.id === 'portal') return -1;
    return 0;
  });
}

function buildPortalEntries(
  providers: Array<{
    provider: { id: string; label: string; formats: { fileName: string; label: string }[] };
  }>,
): PortalDocEntry[] {
  return filterPortalHtmlEntries(
    providers
      .filter(({ provider }) => provider.id !== 'portal')
      .flatMap(({ provider }) =>
        provider.formats.map((format) => ({
          providerId: provider.id,
          providerLabel: provider.label,
          fileName: format.fileName,
          formatLabel: format.label,
        })),
      ),
  );
}

function parseArgs(argv: string[]): RunOptions & { init: boolean } {
  let projectRoot = resolveProjectRoot();
  let outDir = '';
  let providerIds: string[] | 'all' = 'all';
  let discoverOnly = false;
  let listOnly = false;
  let init = false;
  let specUrl: string | undefined;

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];

    if (arg === 'init') {
      init = true;
      continue;
    }

    if (arg === '--project-root' || arg === '-p') {
      projectRoot = path.resolve(argv[i + 1] ?? projectRoot);
      i += 1;
      continue;
    }

    if (arg === '--out' || arg === '-o') {
      outDir = path.resolve(argv[i + 1] ?? '');
      i += 1;
      continue;
    }

    if (arg === '--providers' || arg === '--provider') {
      const raw = argv[i + 1] ?? 'all';
      providerIds =
        raw === 'all'
          ? 'all'
          : raw
              .split(',')
              .map(
                (item) =>
                  PROVIDER_ALIASES[item.trim().toLowerCase()] ?? item.trim(),
              );
      i += 1;
      continue;
    }

    if (arg === '--discover' || arg === '--scan') {
      discoverOnly = true;
      continue;
    }

    if (arg === '--list') {
      listOnly = true;
      continue;
    }

    if (arg === '--spec-url') {
      specUrl = String(argv[i + 1] ?? '').trim() || undefined;
      i += 1;
      continue;
    }

    if (arg.startsWith('-')) continue;

    const alias = PROVIDER_ALIASES[arg.trim().toLowerCase()];
    if (alias === 'all') {
      providerIds = 'all';
      continue;
    }
    if (alias) {
      providerIds = [alias];
    }
  }

  return {
    projectRoot,
    outDir,
    providerIds,
    discoverOnly,
    listOnly,
    init,
    specUrl,
  };
}

function writeOutput(outDir: string, output: DocOutput) {
  const filePath = path.join(outDir, output.fileName);
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, output.content, 'utf-8');
  console.log(`✅ 생성: ${filePath}`);
}

function printDiscovery(results: DocDiscoveryResult[]) {
  console.log('');
  console.log('========================================');
  console.log('문서 소스 탐색 결과');
  console.log('========================================');

  results.forEach((result) => {
    const statusIcon =
      result.status === 'ok' ? '✅' : result.status === 'partial' ? '⚠️' : '❌';
    console.log('');
    console.log(`${statusIcon} [${result.providerLabel}] ${result.summary}`);

    result.items.forEach((item) => {
      const meta = item.meta ? ` (${item.meta})` : '';
      console.log(`   - ${item.label}: ${item.value}${meta}`);
    });

    result.warnings?.forEach((warning) => {
      console.log(`   ! ${warning}`);
    });
  });
}

function printProviderList(
  providers: Array<{
    provider: {
      id: string;
      label: string;
      description: string;
      formats: { id: string; label: string; fileName: string }[];
    };
  }>,
) {
  console.log('');
  console.log('등록된 문서 provider:');
  providers.forEach(({ provider }) => {
    const formats = provider.formats
      .map((format) => `${format.id}→${format.fileName}`)
      .join(', ');
    console.log(` - ${provider.id}: ${provider.label} (${formats})`);
    console.log(`   ${provider.description}`);
  });
}

function printAutoDetectedStructure(
  projectRoot: string,
  config: Awaited<ReturnType<typeof loadDocGenerationConfig>>,
) {
  const structure = getProjectStructure(projectRoot, config);

  console.log('');
  console.log('========================================');
  console.log('프로젝트 구조 자동 탐지');
  console.log('========================================');
  console.log(` - frontendDir: ${structure.frontendDir ?? '(없음)'}`);
  console.log(` - backendDir: ${structure.backendDir ?? '(없음)'}`);
  console.log(` - mapperDir: ${structure.mapperDir ?? '(없음)'}`);
  console.log(` - modelDir: ${structure.modelDir ?? '(없음)'}`);
  console.log(` - errorEnum: ${structure.errorEnumPath ?? '(없음)'}`);
  console.log(` - warKitDir: ${structure.warKitDir ?? '(없음)'}`);
  console.log(` - specUrl: ${config.specUrl ?? '(없음)'}`);
  console.log(' (config에 경로가 없거나 잘못되면 위 값을 사용합니다)');
}

async function runGenerate(options: RunOptions) {
  const config = await loadDocGenerationConfig(options.projectRoot);
  if (options.specUrl) {
    config.specUrl = options.specUrl;
  }
  printAutoDetectedStructure(options.projectRoot, config);
  const outDir = path.resolve(
    options.outDir || path.join(options.projectRoot, config.outDir ?? '산출물'),
  );
  const enabledProviders = await resolveEnabledProviders(
    options.projectRoot,
    config,
  );

  const selectedProviders =
    options.providerIds === 'all'
      ? enabledProviders
      : enabledProviders.filter(({ provider }) =>
          options.providerIds.includes(provider.id),
        );

  if (!selectedProviders.length) {
    throw new Error(
      '실행할 provider 가 없습니다. doc-generation.config.json 을 확인하세요.',
    );
  }

  printProviderList(selectedProviders);

  const allEnabledProviders = await resolveEnabledProviders(
    options.projectRoot,
    config,
  );
  const portalEntries = buildPortalEntries(allEnabledProviders);

  const discoveries = await Promise.all(
    selectedProviders.map(async ({ provider, options: providerOptions }) => {
      const resolvedOptions =
        provider.id === 'portal'
          ? { ...providerOptions, portalEntries }
          : providerOptions;
      const ctx = {
        projectRoot: options.projectRoot,
        outDir,
        options: resolvedOptions,
      };
      return provider.discover(ctx);
    }),
  );

  printDiscovery(discoveries);

  if (options.listOnly || options.discoverOnly) {
    return;
  }

  const outputs: string[] = [];
  const generationOrder = sortProvidersForGeneration(selectedProviders);

  for (const { provider, options: providerOptions } of generationOrder) {
    const resolvedOptions =
      provider.id === 'portal'
        ? { ...providerOptions, portalEntries }
        : providerOptions;

    const ctx = {
      projectRoot: options.projectRoot,
      outDir,
      options: resolvedOptions,
    };

    const formatIds = provider.formats.map((format) => format.id);
    const generated = await provider.generate(ctx, formatIds);
    generated.forEach((output) => {
      writeOutput(outDir, output);
      outputs.push(path.join(outDir, output.fileName));
    });
  }

  console.log('');
  console.log('========================================');
  console.log('문서 생성 완료');
  outputs.forEach((file) => console.log(` - ${file}`));
  console.log('========================================');
}

async function main() {
  const options = parseArgs(process.argv.slice(2));

  if (options.init) {
    await runInit(options.projectRoot);
    return;
  }

  await runGenerate(options);
}

main().catch((err) => {
  console.error('❌ 문서 생성 실패');
  if (err instanceof Error) {
    console.error(err.message);
    if (err.cause) console.error(err.cause);
  } else {
    console.error(err);
  }
  process.exit(1);
});
