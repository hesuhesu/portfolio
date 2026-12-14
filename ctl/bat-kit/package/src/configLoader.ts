import fs from 'fs';
import path from 'path';
import { pathToFileURL } from 'url';

import { resolveProviderOptions } from './pathResolver.js';
import type { DocGenerationConfig, DocProvider, ProviderConfig } from './types.js';
import { builtinProviderMap } from './builtinProviders.js';

const DEFAULT_CONFIG: DocGenerationConfig = {
  projectName: 'Project',
  outDir: '산출물',
  providers: [
    { id: 'api', enabled: true },
    { id: 'erd', enabled: true, options: { schemaSource: 'auto' } },
    { id: 'table', enabled: true, options: { schemaSource: 'auto' } },
    { id: 'stack', enabled: true },
    { id: 'error', enabled: true },
    { id: 'portal', enabled: true },
    { id: 'tech', enabled: false },
    { id: 'screen', enabled: false },
    { id: 'api-diff', enabled: false },
    { id: 'api-coverage', enabled: false },
    { id: 'mapper-spec', enabled: false },
  ],
};

export const KIT_DIR_NAMES = ['bat-kit'] as const;
/** 문서·포털 경로 표기용 기본 키트 폴더명 */
export const KIT_DIR_NAME = 'bat-kit';

const CONFIG_FILE_NAMES = [
  'project.config.json',
  'doc-generation.config.json',
  'doc-generation.config.ts',
  'doc-generation.config.mjs',
] as const;

function isKitFolderName(name: string): boolean {
  return (KIT_DIR_NAMES as readonly string[]).includes(name);
}

export function resolveKitDir(projectRoot: string): string | null {
  for (const kitName of KIT_DIR_NAMES) {
    const kitDir = path.join(projectRoot, kitName);
    if (fs.existsSync(path.join(kitDir, 'project.config.json'))) {
      return kitDir;
    }
    if (fs.existsSync(path.join(kitDir, 'doc-generation.config.json'))) {
      return kitDir;
    }
  }
  return null;
}

function hasProjectMarker(dir: string): boolean {
  if (resolveKitDir(dir)) return true;

  return CONFIG_FILE_NAMES.some((name) =>
    fs.existsSync(path.join(dir, name)),
  );
}

export function resolveProjectRoot(explicit?: string): string {
  if (explicit) return path.resolve(explicit);

  let current = path.resolve(process.cwd());

  for (let depth = 0; depth < 8; depth += 1) {
    if (hasProjectMarker(current)) {
      return current;
    }
    const parent = path.dirname(current);
    if (parent === current) break;
    current = parent;
  }

  return path.resolve(process.cwd(), '..');
}

export function findConfigPath(projectRoot: string): string | null {
  const kitDir = resolveKitDir(projectRoot);
  if (kitDir) {
    const projectConfig = path.join(kitDir, 'project.config.json');
    if (fs.existsSync(projectConfig)) {
      return projectConfig;
    }
    return path.join(kitDir, 'doc-generation.config.json');
  }

  for (const name of CONFIG_FILE_NAMES) {
    const candidate = path.join(projectRoot, name);
    if (fs.existsSync(candidate)) return candidate;
  }
  return null;
}

function readPackageJson(packageJsonPath: string): {
  scripts?: Record<string, string>;
  dependencies?: Record<string, string>;
  devDependencies?: Record<string, string>;
} | null {
  try {
    return JSON.parse(fs.readFileSync(packageJsonPath, 'utf-8'));
  } catch {
    return null;
  }
}

function isFrontendPackage(pkg: {
  scripts?: Record<string, string>;
  dependencies?: Record<string, string>;
  devDependencies?: Record<string, string>;
}): boolean {
  return Boolean(
    pkg.scripts?.docs ||
      pkg.scripts?.['docs:gen'] ||
      pkg.dependencies?.['@g9soft/doc-gen'] ||
      pkg.devDependencies?.['@g9soft/doc-gen'] ||
      pkg.dependencies?.vite ||
      pkg.devDependencies?.vite,
  );
}

export async function loadDocGenerationConfig(
  projectRoot: string,
): Promise<DocGenerationConfig> {
  const resolvedRoot = path.resolve(projectRoot);
  const configPath = findConfigPath(resolvedRoot);

  let loaded: DocGenerationConfig = DEFAULT_CONFIG;

  if (configPath) {
    if (configPath.endsWith('.json')) {
      const raw = JSON.parse(fs.readFileSync(configPath, 'utf-8'));
      loaded = { ...DEFAULT_CONFIG, ...raw };
    } else {
      const imported = await import(pathToFileURL(configPath).href);
      loaded = {
        ...DEFAULT_CONFIG,
        ...(imported.default ?? imported.config ?? {}),
      };
    }
  }

  const frontendDir = loaded.frontendDir ?? detectFrontendDir(resolvedRoot);
  const backendDir = loaded.backendDir ?? detectBackendDir(resolvedRoot);

  return {
    ...loaded,
    projectName: loaded.projectName ?? path.basename(resolvedRoot),
    frontendDir: frontendDir ?? undefined,
    backendDir: backendDir ?? undefined,
  };
}

export function resolveFrontendDir(
  projectRoot: string,
  config: DocGenerationConfig,
): string {
  if (config.frontendDir) {
    return path.resolve(projectRoot, config.frontendDir);
  }

  const detected = detectFrontendDir(projectRoot);
  if (detected) {
    return path.resolve(projectRoot, detected);
  }

  throw new Error(
    'frontendDir 가 설정되지 않았습니다. doc-generation.config.json 에 frontendDir 을 추가하거나 `doc-gen init` 을 실행하세요.',
  );
}

export function detectFrontendDir(projectRoot: string): string | null {
  const root = path.resolve(projectRoot);
  const cwd = path.resolve(process.cwd());

  if (cwd.startsWith(root)) {
    let current = cwd;
    while (current.startsWith(root)) {
      const packageJsonPath = path.join(current, 'package.json');
      if (fs.existsSync(packageJsonPath)) {
        const pkg = readPackageJson(packageJsonPath);
        if (pkg && isFrontendPackage(pkg)) {
          const relative = path.relative(root, current).replace(/\\/g, '/');
          if (relative && !relative.startsWith('..')) {
            return relative;
          }
        }
      }
      if (current === root) break;
      const parent = path.dirname(current);
      if (parent === current) break;
      current = parent;
    }
  }

  const entries = fs.readdirSync(root, { withFileTypes: true });

  for (const entry of entries) {
    if (!entry.isDirectory()) continue;
    if (isKitFolderName(entry.name)) continue;

    const packageJsonPath = path.join(root, entry.name, 'package.json');
    if (!fs.existsSync(packageJsonPath)) continue;

    const pkg = readPackageJson(packageJsonPath);
    if (pkg && isFrontendPackage(pkg)) {
      return entry.name;
    }
  }

  return null;
}

export function detectBackendDir(projectRoot: string): string | null {
  const entries = fs.readdirSync(projectRoot, { withFileTypes: true });

  for (const entry of entries) {
    if (!entry.isDirectory()) continue;
    if (fs.existsSync(path.join(projectRoot, entry.name, 'pom.xml'))) {
      return entry.name;
    }
  }

  return null;
}

async function loadCustomProvider(
  projectRoot: string,
  providerConfig: ProviderConfig,
): Promise<DocProvider | null> {
  if (!providerConfig.module) return null;

  const modulePath = path.resolve(projectRoot, providerConfig.module);
  if (!fs.existsSync(modulePath)) {
    console.warn(`⚠️  custom provider module 없음: ${modulePath}`);
    return null;
  }

  const imported = await import(pathToFileURL(modulePath).href);
  return imported.default ?? imported.provider ?? null;
}

export async function resolveEnabledProviders(
  projectRoot: string,
  config: DocGenerationConfig,
): Promise<Array<{ provider: DocProvider; options: Record<string, unknown> }>> {
  const enabled = config.providers.filter((item) => item.enabled !== false);
  const resolved: Array<{
    provider: DocProvider;
    options: Record<string, unknown>;
  }> = [];

  for (const item of enabled) {
    const builtin = builtinProviderMap[item.id];
    if (builtin) {
      resolved.push({
        provider: builtin,
        options: resolveProviderOptions(
          projectRoot,
          config,
          item.options ?? {},
        ),
      });
      continue;
    }

    const custom = await loadCustomProvider(projectRoot, item);
    if (custom) {
      resolved.push({
        provider: custom,
        options: resolveProviderOptions(
          projectRoot,
          config,
          item.options ?? {},
        ),
      });
    } else {
      console.warn(`⚠️  알 수 없는 provider: ${item.id}`);
    }
  }

  return resolved;
}
