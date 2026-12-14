import path from 'path';

import { mergeDetectedProviderOptions } from './projectStructureDetector.js';
import type { DocGenerationConfig } from './types.js';

export type PathVariables = {
  projectRoot: string;
  frontendDir?: string;
  backendDir?: string;
  projectName?: string;
};

export function applyPathTemplate(value: string, vars: PathVariables): string {
  return value
    .replace(/\{frontendDir\}/g, vars.frontendDir ?? '')
    .replace(/\{backendDir\}/g, vars.backendDir ?? '')
    .replace(/\{projectRoot\}/g, vars.projectRoot);
}

function resolveValue(
  value: unknown,
  vars: PathVariables,
): unknown {
  if (typeof value === 'string') {
    return applyPathTemplate(value, vars);
  }

  if (Array.isArray(value)) {
    return value.map((item) => resolveValue(item, vars));
  }

  return value;
}

export function buildPathVariables(
  projectRoot: string,
  config: DocGenerationConfig,
): PathVariables {
  return {
    projectRoot,
    frontendDir: config.frontendDir,
    backendDir: config.backendDir,
    projectName: config.projectName,
  };
}

export function resolveProviderOptions(
  projectRoot: string,
  config: DocGenerationConfig,
  providerOptions: Record<string, unknown> = {},
): Record<string, unknown> {
  const vars = buildPathVariables(projectRoot, config);
  const frontendRoot = config.frontendDir
    ? path.resolve(projectRoot, config.frontendDir)
    : projectRoot;

  const resolved: Record<string, unknown> = {
    projectName: config.projectName ?? 'Project',
    frontendDir: config.frontendDir,
    backendDir: config.backendDir,
    frontendRoot,
    specUrl: config.specUrl,
  };

  if (config.openApiSnapshotPath || config.frontendDir) {
    const snapshotTemplate =
      config.openApiSnapshotPath ?? '{frontendDir}/src/apis/current-api.json';
    resolved.openApiSnapshotPath = path.resolve(
      projectRoot,
      applyPathTemplate(snapshotTemplate, vars),
    );
  }

  Object.entries(providerOptions).forEach(([key, value]) => {
    resolved[key] = resolveValue(value, vars);
  });

  if (config.backendDir) {
    if (typeof resolved.mapperDir !== 'string' || !resolved.mapperDir.trim()) {
      resolved.mapperDir = applyPathTemplate(
        '{backendDir}/src/main/resources/mapper',
        vars,
      );
    }
  }

  return mergeDetectedProviderOptions(projectRoot, config, resolved);
}

export function requireOptionPath(
  options: Record<string, unknown>,
  key: string,
  hint: string,
): string {
  const value = options[key];
  if (typeof value !== 'string' || !value.trim()) {
    throw new Error(
      `${key} 가 설정되지 않았습니다. doc-generation.config.json 의 ${hint} 을 확인하세요.`,
    );
  }
  return value;
}
