import fs from 'fs';
import path from 'path';

export type FrontendApiEndpoint = {
  functionName: string;
  method: string;
  path: string;
  summary: string;
  sourceFile: string;
  apiModule: string;
};

const HTTP_METHODS = ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS', 'HEAD'];

function parseJsDocBlock(block: string): { summary: string; method: string; path: string } {
  const lines = block
    .split('\n')
    .map((line) => line.replace(/^\s*\*\s?/, '').trim())
    .filter(Boolean);

  const summary = lines[0] ?? '';
  let method = '';
  let apiPath = '';

  lines.forEach((line) => {
    const match = line.match(
      /^(GET|POST|PUT|PATCH|DELETE|OPTIONS|HEAD)\s+(\/api\/\S+)/i,
    );
    if (match) {
      method = match[1].toUpperCase();
      apiPath = match[2].replace(/[`'"]/g, '');
    }
  });

  return { summary, method, path: apiPath };
}

function parseHttpCallFromBody(body: string): { method: string; path: string } | null {
  const patterns = [
    /baseApi\.(get|post|put|patch|delete)\s*\(\s*[`'"]([^`'"]+)[`'"]/i,
    /baseApi\.(get|post|put|patch|delete)\s*\(\s*`([^`]+)`/i,
  ];

  for (const pattern of patterns) {
    const match = body.match(pattern);
    if (!match) continue;

    let apiPath = match[2];
    apiPath = apiPath.replace(/\$\{[^}]+\}/g, '{param}');
    return { method: match[1].toUpperCase(), path: apiPath };
  }

  return null;
}

function normalizeApiPath(apiPath: string): string {
  return apiPath
    .replace(/\$\{[^}]+\}/g, '{param}')
    .replace(/\{(\w+)\}/g, '{$1}')
    .replace(/\/+/g, '/');
}

export function buildEndpointKey(method: string, apiPath: string): string {
  return `${method.toUpperCase()} ${normalizeApiPath(apiPath)}`;
}

export function parseFrontendApiFile(
  filePath: string,
  apisRoot: string,
): FrontendApiEndpoint[] {
  const source = fs.readFileSync(filePath, 'utf-8');
  const apiModule = path.basename(filePath, path.extname(filePath));
  const endpoints: FrontendApiEndpoint[] = [];

  const functionPattern =
    /\/\*\*([\s\S]*?)\*\/\s*export async function (\w+Api)\s*\(/g;

  let match: RegExpExecArray | null;
  while ((match = functionPattern.exec(source)) !== null) {
    const jsDoc = parseJsDocBlock(match[1]);
    const functionName = match[2];
    const bodyStart = match.index + match[0].length;
    const body = source.slice(bodyStart, bodyStart + 1200);
    const fallback = parseHttpCallFromBody(body);

    const method = jsDoc.method || fallback?.method || '';
    const apiPath = jsDoc.path || fallback?.path || '';

    if (!method || !apiPath) continue;
    if (!HTTP_METHODS.includes(method)) continue;

    endpoints.push({
      functionName,
      method,
      path: normalizeApiPath(apiPath),
      summary: jsDoc.summary,
      sourceFile: path.relative(apisRoot, filePath).replace(/\\/g, '/'),
      apiModule,
    });
  }

  return endpoints;
}

export function parseFrontendApiDir(apisDir: string): FrontendApiEndpoint[] {
  if (!fs.existsSync(apisDir)) return [];

  const endpoints: FrontendApiEndpoint[] = [];

  fs.readdirSync(apisDir, { withFileTypes: true }).forEach((entry) => {
    if (!entry.isFile()) return;
    if (!entry.name.endsWith('.ts') && !entry.name.endsWith('.tsx')) return;

    const filePath = path.join(apisDir, entry.name);
    endpoints.push(...parseFrontendApiFile(filePath, apisDir));
  });

  return endpoints.sort((a, b) =>
    buildEndpointKey(a.method, a.path).localeCompare(
      buildEndpointKey(b.method, b.path),
    ),
  );
}
