import fs from 'fs';
import path from 'path';

import type { FrontendApiEndpoint } from './frontendApiParser.js';
import { parseFrontendApiDir } from './frontendApiParser.js';
import { collectScreenRoutes, type ScreenRoute } from './screenRouteParser.js';

export type ScreenApiUsage = {
  screen: ScreenRoute;
  files: Array<{
    relativePath: string;
    apiImports: string[];
    apiCalls: string[];
  }>;
  endpoints: FrontendApiEndpoint[];
};

const API_IMPORT_PATTERN =
  /import\s*\{([^}]+)\}\s*from\s*['"]([^'"]*\/apis\/[^'"]+)['"]/g;
const API_CALL_PATTERN = /\b([a-z][A-Za-z0-9]*Api)\s*\(/g;

function walkSourceFiles(dir: string, root: string, result: string[] = []): string[] {
  if (!fs.existsSync(dir)) return result;

  fs.readdirSync(dir, { withFileTypes: true }).forEach((entry) => {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkSourceFiles(fullPath, root, result);
      return;
    }
    if (/\.(tsx?|jsx?)$/.test(entry.name)) {
      result.push(fullPath);
    }
  });

  return result;
}

function detectScreenId(relativePath: string, routes: ScreenRoute[]): string | null {
  const normalized = relativePath.replace(/\\/g, '/');
  const matched = routes.find((route) =>
    normalized.startsWith(`${route.id}/`) || normalized === `${route.id}`,
  );
  return matched?.id ?? null;
}

function collectFileApiUsage(filePath: string, pagesRoot: string) {
  const content = fs.readFileSync(filePath, 'utf-8');
  const apiImports = new Set<string>();
  const apiCalls = new Set<string>();

  let match: RegExpExecArray | null;
  while ((match = API_IMPORT_PATTERN.exec(content)) !== null) {
    match[1]
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean)
      .forEach((name) => apiImports.add(name));
  }

  while ((match = API_CALL_PATTERN.exec(content)) !== null) {
    apiCalls.add(match[1]);
  }

  return {
    relativePath: path.relative(pagesRoot, filePath).replace(/\\/g, '/'),
    apiImports: [...apiImports].sort(),
    apiCalls: [...apiCalls].sort(),
  };
}

export function collectScreenApiUsage(frontendRoot: string): {
  routes: ScreenRoute[];
  usages: ScreenApiUsage[];
  allEndpoints: FrontendApiEndpoint[];
} {
  const pagesDir = path.join(frontendRoot, 'src/pages');
  const apisDir = path.join(frontendRoot, 'src/apis');
  const routes = collectScreenRoutes(frontendRoot);
  const allEndpoints = parseFrontendApiDir(apisDir);
  const endpointByName = new Map(
    allEndpoints.map((endpoint) => [endpoint.functionName, endpoint]),
  );

  const usageMap = new Map<string, ScreenApiUsage>();

  routes.forEach((route) => {
    usageMap.set(route.id, {
      screen: route,
      files: [],
      endpoints: [],
    });
  });

  const pageFiles = walkSourceFiles(pagesDir, pagesDir);
  pageFiles.forEach((filePath) => {
    const relative = path.relative(pagesDir, filePath).replace(/\\/g, '/');
    const screenId = detectScreenId(relative, routes);
    if (!screenId) return;

    const usage = usageMap.get(screenId);
    if (!usage) return;

    const fileUsage = collectFileApiUsage(filePath, pagesDir);
    if (!fileUsage.apiImports.length && !fileUsage.apiCalls.length) return;

    usage.files.push(fileUsage);
  });

  usageMap.forEach((usage) => {
    const names = new Set<string>();
    usage.files.forEach((file) => {
      file.apiImports.forEach((name) => names.add(name));
      file.apiCalls.forEach((name) => names.add(name));
    });

    usage.endpoints = [...names]
      .map((name) => endpointByName.get(name))
      .filter((endpoint): endpoint is FrontendApiEndpoint => Boolean(endpoint))
      .sort((a, b) => a.functionName.localeCompare(b.functionName));
  });

  return {
    routes,
    usages: [...usageMap.values()].sort((a, b) =>
      a.screen.id.localeCompare(b.screen.id),
    ),
    allEndpoints,
  };
}
