import fs from 'fs';
import path from 'path';

import type { FrontendApiEndpoint } from './frontendApiParser.js';
import { parseFrontendApiDir } from './frontendApiParser.js';

export type HookApiMapping = {
  hookName: string;
  hookFile: string;
  category: string;
  summary: string;
  method: string;
  path: string;
  apiFunction: string;
  apiModule: string;
  hookType: 'query' | 'mutation' | 'unknown';
};

function walkHookFiles(dir: string, root: string, result: string[] = []): string[] {
  if (!fs.existsSync(dir)) return result;

  fs.readdirSync(dir, { withFileTypes: true }).forEach((entry) => {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkHookFiles(fullPath, root, result);
      return;
    }
    if (entry.isFile() && /^use[A-Z].*\.tsx?$/.test(entry.name)) {
      result.push(fullPath);
    }
  });

  return result;
}

function parseJsDocBlock(block: string): {
  summary: string;
  method: string;
  path: string;
} {
  const lines = block
    .split('\n')
    .map((line) => line.replace(/^\s*\*\s?/, '').trim())
    .filter(Boolean);

  const summary = lines.find((line) => !line.startsWith('Hook:')) ?? '';
  let method = '';
  let apiPath = '';

  lines.forEach((line) => {
    const match = line.match(
      /^(GET|POST|PUT|PATCH|DELETE)\s+(\/api\/\S+)/i,
    );
    if (match) {
      method = match[1].toUpperCase();
      apiPath = match[2].replace(/[`'"]/g, '');
    }
  });

  return { summary, method, path: apiPath };
}

function parseApiImports(source: string): Map<string, string> {
  const imports = new Map<string, string>();
  const pattern =
    /import\s*\{([^}]+)\}\s*from\s*['"](?:\.\.\/)+apis\/([^'"]+)['"]/g;
  let match: RegExpExecArray | null;

  while ((match = pattern.exec(source)) !== null) {
    const moduleName = match[2];
    match[1]
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean)
      .forEach((name) => imports.set(name, moduleName));
  }

  return imports;
}

function detectHookType(source: string): HookApiMapping['hookType'] {
  if (source.includes('useMutation')) return 'mutation';
  if (source.includes('useQuery')) return 'query';
  return 'unknown';
}

function detectApiFunction(source: string): string {
  const patterns = [
    /mutationFn\s*:\s*(?:\([^)]*\)\s*=>|async\s*\([^)]*\)\s*=>\s*)(\w+Api)\s*\(/,
    /queryFn\s*:\s*(?:\([^)]*\)\s*=>|async\s*\([^)]*\)\s*=>\s*)(\w+Api)\s*\(/,
    /mutationFn\s*:\s*(\w+Api)\b/,
    /queryFn\s*:\s*(\w+Api)\b/,
  ];

  for (const pattern of patterns) {
    const match = source.match(pattern);
    if (match?.[1]) return match[1];
  }

  return '';
}

function parseHookFile(
  filePath: string,
  hooksRoot: string,
  endpointByFunction: Map<string, FrontendApiEndpoint>,
): HookApiMapping | null {
  const source = fs.readFileSync(filePath, 'utf-8');
  const hookMatch = source.match(
    /\/\*\*([\s\S]*?)\*\/\s*export const (use\w+)/,
  );
  if (!hookMatch) return null;

  const jsDoc = parseJsDocBlock(hookMatch[1]);
  const hookName = hookMatch[2];
  const apiImports = parseApiImports(source);
  const apiFunction = detectApiFunction(source);
  const apiModule = apiImports.get(apiFunction) ?? '';
  const endpoint = endpointByFunction.get(apiFunction);
  const relativePath = path.relative(hooksRoot, filePath).replace(/\\/g, '/');
  const category = path.dirname(relativePath).replace(/\\/g, '/');
  const normalizedCategory = category === '.' ? '(root)' : category;

  return {
    hookName,
    hookFile: relativePath,
    category: normalizedCategory,
    summary: jsDoc.summary || endpoint?.summary || '-',
    method: jsDoc.method || endpoint?.method || '',
    path: jsDoc.path || endpoint?.path || '',
    apiFunction: apiFunction || '-',
    apiModule: apiModule || endpoint?.apiModule || '-',
    hookType: detectHookType(source),
  };
}

export function collectHooksApiMappings(frontendRoot: string): {
  mappings: HookApiMapping[];
  categories: string[];
  endpointCount: number;
} {
  const hooksDir = path.join(frontendRoot, 'src/hooks');
  const apisDir = path.join(frontendRoot, 'src/apis');
  const endpoints = parseFrontendApiDir(apisDir);
  const endpointByFunction = new Map(
    endpoints.map((endpoint) => [endpoint.functionName, endpoint]),
  );

  const mappings = walkHookFiles(hooksDir, hooksDir)
    .map((filePath) => parseHookFile(filePath, hooksDir, endpointByFunction))
    .filter((item): item is HookApiMapping => item !== null)
    .sort((a, b) => {
      const categoryCompare = a.category.localeCompare(b.category, 'ko');
      if (categoryCompare !== 0) return categoryCompare;
      return a.hookName.localeCompare(b.hookName, 'ko');
    });

  const categories = [...new Set(mappings.map((item) => item.category))].sort(
    (a, b) => a.localeCompare(b, 'ko'),
  );

  return {
    mappings,
    categories,
    endpointCount: endpoints.length,
  };
}
