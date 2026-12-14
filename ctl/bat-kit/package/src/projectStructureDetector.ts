import fs from 'fs';
import path from 'path';

import {
  detectBackendDir,
  detectFrontendDir,
} from './configLoader.js';
import { findErrorEnumFile } from './parsers/exceptionEnumParser.js';
import type { DocGenerationConfig } from './types.js';

export type DetectedProjectStructure = {
  frontendDir: string | null;
  backendDir: string | null;
  mapperDir: string | null;
  modelDir: string | null;
  errorEnumPath: string | null;
  warKitDir: string | null;
};

const MODEL_DIR_WEIGHT: Record<string, number> = {
  model: 100,
  models: 95,
  entity: 100,
};

const MODEL_DIR_FALLBACK_WEIGHT: Record<string, number> = {
  domain: 60,
  dto: 20,
};

function isEnumJavaFile(source: string): boolean {
  return /public\s+enum\s+/i.test(source);
}

function isEntityJavaFile(source: string, strict: boolean): boolean {
  if (isEnumJavaFile(source)) return false;
  if (!/public\s+class\s+\w+/i.test(source)) return false;
  if (!strict) return true;
  return /@Entity\b|@Table\b|@Schema\b/.test(source);
}

function scoreJavaEntityFiles(dir: string, strict = false): number {
  if (!fs.existsSync(dir)) return 0;

  let score = 0;
  const walk = (current: string) => {
    fs.readdirSync(current, { withFileTypes: true }).forEach((entry) => {
      const fullPath = path.join(current, entry.name);
      if (entry.isDirectory()) {
        if (['type', 'types', 'enums', 'enum'].includes(entry.name)) return;
        walk(fullPath);
        return;
      }
      if (!entry.name.endsWith('.java')) return;

      const source = fs.readFileSync(fullPath, 'utf-8');
      if (isEntityJavaFile(source, strict)) score += 1;
    });
  };
  walk(dir);
  return score;
}

const structureCache = new Map<string, DetectedProjectStructure>();

function countXmlFiles(dir: string): number {
  if (!fs.existsSync(dir)) return 0;

  let count = 0;
  const walk = (current: string) => {
    fs.readdirSync(current, { withFileTypes: true }).forEach((entry) => {
      const fullPath = path.join(current, entry.name);
      if (entry.isDirectory()) {
        walk(fullPath);
        return;
      }
      if (entry.name.endsWith('.xml')) count += 1;
    });
  };
  walk(dir);
  return count;
}


function detectMapperDir(backendRoot: string): string | null {
  const defaultPath = path.join(backendRoot, 'src/main/resources/mapper');
  if (countXmlFiles(defaultPath) > 0) return defaultPath;

  const resourcesRoot = path.join(backendRoot, 'src/main/resources');
  if (!fs.existsSync(resourcesRoot)) return null;

  const matches: Array<{ dir: string; score: number }> = [];

  const walk = (current: string) => {
    fs.readdirSync(current, { withFileTypes: true }).forEach((entry) => {
      if (!entry.isDirectory()) return;
      const fullPath = path.join(current, entry.name);
      if (entry.name === 'mapper') {
        const score = countXmlFiles(fullPath);
        if (score > 0) matches.push({ dir: fullPath, score });
      }
      walk(fullPath);
    });
  };

  walk(resourcesRoot);
  matches.sort((a, b) => b.score - a.score);
  if (matches[0]) return matches[0].dir;
  return fs.existsSync(defaultPath) ? defaultPath : null;
}

function collectModelDirCandidates(
  javaRoot: string,
  weights: Record<string, number>,
  strict: boolean,
): Array<{ dir: string; score: number }> {
  const candidates: Array<{ dir: string; score: number }> = [];

  const walk = (current: string, depth: number) => {
    if (depth > 8) return;

    fs.readdirSync(current, { withFileTypes: true }).forEach((entry) => {
      if (!entry.isDirectory()) return;

      const fullPath = path.join(current, entry.name);
      const weight = weights[entry.name];

      if (weight) {
        const javaCount = scoreJavaEntityFiles(fullPath, strict);
        if (javaCount >= 2) {
          candidates.push({ dir: fullPath, score: javaCount * weight });
        }
      }

      walk(fullPath, depth + 1);
    });
  };

  walk(javaRoot, 0);
  return candidates;
}

function detectModelDir(backendRoot: string): string | null {
  const javaRoot = path.join(backendRoot, 'src/main/java');
  if (!fs.existsSync(javaRoot)) return null;

  const primary = collectModelDirCandidates(javaRoot, MODEL_DIR_WEIGHT, false);
  primary.sort((a, b) => b.score - a.score);
  if (primary[0]) return primary[0].dir;

  const fallback = collectModelDirCandidates(
    javaRoot,
    MODEL_DIR_FALLBACK_WEIGHT,
    true,
  );
  fallback.sort((a, b) => b.score - a.score);
  return fallback[0]?.dir ?? null;
}

function detectWarKitDir(projectRoot: string): string | null {
  const batKit = path.join(projectRoot, 'bat-kit');
  if (fs.existsSync(path.join(batKit, 'project.config.json'))) {
    return batKit;
  }
  return null;
}

export function detectProjectStructure(
  projectRoot: string,
  config: Pick<DocGenerationConfig, 'frontendDir' | 'backendDir'> = {},
): DetectedProjectStructure {
  const resolvedRoot = path.resolve(projectRoot);
  const frontendDir = config.frontendDir ?? detectFrontendDir(resolvedRoot);
  const backendDir = config.backendDir ?? detectBackendDir(resolvedRoot);

  let mapperDir: string | null = null;
  let modelDir: string | null = null;
  let errorEnumPath: string | null = null;

  if (backendDir) {
    const backendRoot = path.join(resolvedRoot, backendDir);
    mapperDir = detectMapperDir(backendRoot);
    modelDir = detectModelDir(backendRoot);
    errorEnumPath = findErrorEnumFile(backendRoot);
  }

  return {
    frontendDir,
    backendDir,
    mapperDir,
    modelDir,
    errorEnumPath,
    warKitDir: detectWarKitDir(resolvedRoot),
  };
}

export function getProjectStructure(
  projectRoot: string,
  config: DocGenerationConfig,
): DetectedProjectStructure {
  const key = path.resolve(projectRoot);
  if (!structureCache.has(key)) {
    structureCache.set(key, detectProjectStructure(key, config));
  }
  return structureCache.get(key)!;
}

function pathExists(target: string): boolean {
  return Boolean(target) && fs.existsSync(target);
}

function resolveConfiguredPath(
  projectRoot: string,
  configured: unknown,
  template: string,
  vars: { frontendDir?: string; backendDir?: string; projectRoot: string },
): string | null {
  if (typeof configured !== 'string' || !configured.trim()) return null;

  const resolved = path.resolve(
    projectRoot,
    configured
      .replace(/\{frontendDir\}/g, vars.frontendDir ?? '')
      .replace(/\{backendDir\}/g, vars.backendDir ?? '')
      .replace(/\{projectRoot\}/g, vars.projectRoot),
  );
  return pathExists(resolved) ? resolved : null;
}

export function mergeDetectedProviderOptions(
  projectRoot: string,
  config: DocGenerationConfig,
  resolved: Record<string, unknown>,
): Record<string, unknown> {
  const structure = getProjectStructure(projectRoot, {
    ...config,
    frontendDir:
      (resolved.frontendDir as string | undefined) ?? config.frontendDir,
    backendDir: (resolved.backendDir as string | undefined) ?? config.backendDir,
  });

  const vars = {
    projectRoot,
    frontendDir: (structure.frontendDir ?? config.frontendDir) as
      | string
      | undefined,
    backendDir: (structure.backendDir ?? config.backendDir) as
      | string
      | undefined,
  };

  if (!resolved.frontendDir && structure.frontendDir) {
    resolved.frontendDir = structure.frontendDir;
  }
  if (!resolved.backendDir && structure.backendDir) {
    resolved.backendDir = structure.backendDir;
  }
  if (structure.frontendDir) {
    resolved.frontendRoot = path.join(projectRoot, structure.frontendDir);
  }

  const mapperConfigured = resolveConfiguredPath(
    projectRoot,
    resolved.mapperDir,
    '{backendDir}/src/main/resources/mapper',
    vars,
  );
  resolved.mapperDir =
    mapperConfigured ??
    structure.mapperDir ??
    (vars.backendDir
      ? path.join(projectRoot, vars.backendDir, 'src/main/resources/mapper')
      : resolved.mapperDir);

  const modelConfigured = resolveConfiguredPath(
    projectRoot,
    resolved.modelDir,
    '{backendDir}/src/main/java',
    vars,
  );
  resolved.modelDir = modelConfigured ?? structure.modelDir ?? resolved.modelDir;

  const errorConfigured = resolveConfiguredPath(
    projectRoot,
    resolved.exceptionEnumPath,
    '',
    vars,
  );
  resolved.exceptionEnumPath =
    errorConfigured ?? structure.errorEnumPath ?? resolved.exceptionEnumPath;

  const warConfigured = resolveConfiguredPath(
    projectRoot,
    resolved.warKitDir,
    'bat-kit',
    vars,
  );
  resolved.warKitDir =
    warConfigured ??
    structure.warKitDir ??
    path.join(projectRoot, 'bat-kit');

  resolved.autoDetected = structure;
  return resolved;
}
