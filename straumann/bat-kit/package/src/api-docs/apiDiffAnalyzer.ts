import fs from 'fs';
import path from 'path';
import type { OpenAPIV3 } from 'openapi-types';

import {
  buildEndpointKey,
  parseFrontendApiDir,
  type FrontendApiEndpoint,
} from '../parsers/frontendApiParser.js';

export type ApiDiffReport = {
  generatedAt: string;
  specSource: string;
  specEndpointCount: number;
  frontendEndpointCount: number;
  onlyInSpec: string[];
  onlyInFrontend: string[];
  matched: string[];
  baselineDiff?: {
    added: string[];
    removed: string[];
    changed: string[];
  };
};

function collectSpecEndpoints(spec: OpenAPIV3.Document): Map<string, string> {
  const map = new Map<string, string>();

  Object.entries(spec.paths ?? {}).forEach(([url, methods]) => {
    if (!methods || typeof methods !== 'object') return;

    Object.entries(methods).forEach(([method, operation]) => {
      if (!operation || typeof operation !== 'object') return;
      if (method === 'parameters') return;

      const key = buildEndpointKey(method, url);
      const summary =
        (operation as OpenAPIV3.OperationObject).summary?.trim() || '';
      map.set(key, summary);
    });
  });

  return map;
}

function collectFrontendEndpointMap(
  endpoints: FrontendApiEndpoint[],
): Map<string, string> {
  const map = new Map<string, string>();
  endpoints.forEach((endpoint) => {
    map.set(
      buildEndpointKey(endpoint.method, endpoint.path),
      endpoint.functionName,
    );
  });
  return map;
}

function diffBaselineSpecs(
  previous: OpenAPIV3.Document,
  current: OpenAPIV3.Document,
): { added: string[]; removed: string[]; changed: string[] } {
  const prev = collectSpecEndpoints(previous);
  const curr = collectSpecEndpoints(current);

  const added = [...curr.keys()].filter((key) => !prev.has(key)).sort();
  const removed = [...prev.keys()].filter((key) => !curr.has(key)).sort();
  const changed: string[] = [];

  [...curr.keys()].forEach((key) => {
    if (!prev.has(key)) return;
    if (prev.get(key) !== curr.get(key)) {
      changed.push(`${key} (summary: ${prev.get(key) || '-'} → ${curr.get(key) || '-'})`);
    }
  });

  return { added, removed, changed };
}

export function analyzeApiDiff(
  spec: OpenAPIV3.Document,
  frontendRoot: string,
  specSource: string,
): ApiDiffReport {
  const apisDir = path.join(frontendRoot, 'src/apis');
  const frontendEndpoints = parseFrontendApiDir(apisDir);
  const specMap = collectSpecEndpoints(spec);
  const frontendMap = collectFrontendEndpointMap(frontendEndpoints);

  const onlyInSpec = [...specMap.keys()]
    .filter((key) => !frontendMap.has(key))
    .sort();
  const onlyInFrontend = [...frontendMap.keys()]
    .filter((key) => !specMap.has(key))
    .sort();
  const matched = [...specMap.keys()]
    .filter((key) => frontendMap.has(key))
    .sort();

  const baselinePath = path.join(frontendRoot, 'src/apis/api-spec.json');
  const currentPath = path.join(frontendRoot, 'src/apis/current-api.json');

  let baselineDiff: ApiDiffReport['baselineDiff'];
  if (fs.existsSync(baselinePath) && fs.existsSync(currentPath)) {
    try {
      const previous = JSON.parse(
        fs.readFileSync(baselinePath, 'utf-8'),
      ) as OpenAPIV3.Document;
      const current = JSON.parse(
        fs.readFileSync(currentPath, 'utf-8'),
      ) as OpenAPIV3.Document;
      baselineDiff = diffBaselineSpecs(previous, current);
    } catch {
      baselineDiff = undefined;
    }
  }

  return {
    generatedAt: new Date().toISOString(),
    specSource,
    specEndpointCount: specMap.size,
    frontendEndpointCount: frontendMap.size,
    onlyInSpec,
    onlyInFrontend,
    matched,
    baselineDiff,
  };
}
