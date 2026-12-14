/**
 * @file API 커버리지 분석기
 * @description OpenAPI · 프론트 API layer · hooks · 화면 직접 호출 교차 분석
 */
import path from 'path';
import type { OpenAPIV3 } from 'openapi-types';

import { collectHooksApiMappings } from './hooksApiParser.js';
import {
  buildEndpointKey,
  parseFrontendApiDir,
  type FrontendApiEndpoint,
} from './frontendApiParser.js';
import { collectScreenApiUsage } from './screenApiCollector.js';

export type ApiCoverageStatus =
  | 'active'
  | 'dormant'
  | 'spec-only'
  | 'frontend-only'
  | 'orphan-usage';

export type ApiCoverageRow = {
  key: string;
  method: string;
  path: string;
  summary: string;
  apiFunction: string;
  inSpec: boolean;
  inFrontend: boolean;
  inHook: boolean;
  inScreen: boolean;
  hookNames: string[];
  screenLabels: string[];
  status: ApiCoverageStatus;
};

export type ApiCoverageReport = {
  generatedAt: string;
  specSource: string;
  specEndpointCount: number;
  frontendEndpointCount: number;
  hookCount: number;
  screenWithApiCount: number;
  rows: ApiCoverageRow[];
  directScreenBypass: ApiCoverageRow[];
  hookOnlyRows: ApiCoverageRow[];
  summary: {
    active: number;
    dormant: number;
    specOnly: number;
    frontendOnly: number;
    orphanUsage: number;
    directBypass: number;
    hookOnly: number;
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

function resolveStatus(
  inSpec: boolean,
  inFrontend: boolean,
  inHook: boolean,
  inScreen: boolean,
): ApiCoverageStatus {
  if (inSpec && inFrontend && (inHook || inScreen)) return 'active';
  if (inSpec && inFrontend && !inHook && !inScreen) return 'dormant';
  if (inSpec && !inFrontend) return 'spec-only';
  if (!inSpec && inFrontend) return 'frontend-only';
  if (inHook || inScreen) return 'orphan-usage';
  return 'dormant';
}

/** OpenAPI·API layer·hooks·화면 사용처를 교차 분석 */
export function analyzeApiCoverage(
  spec: OpenAPIV3.Document,
  frontendRoot: string,
  specSource: string,
): ApiCoverageReport {
  const apisDir = path.join(frontendRoot, 'src/apis');
  const frontendEndpoints = parseFrontendApiDir(apisDir);
  const specMap = collectSpecEndpoints(spec);
  const frontendByKey = new Map<string, FrontendApiEndpoint>();

  frontendEndpoints.forEach((endpoint) => {
    const key = buildEndpointKey(endpoint.method, endpoint.path);
    frontendByKey.set(key, endpoint);
  });

  const { mappings: hookMappings } = collectHooksApiMappings(frontendRoot);
  const hooksByKey = new Map<string, string[]>();
  hookMappings.forEach((mapping) => {
    if (!mapping.method || !mapping.path) return;
    const key = buildEndpointKey(mapping.method, mapping.path);
    const existing = hooksByKey.get(key) ?? [];
    if (!existing.includes(mapping.hookName)) {
      existing.push(mapping.hookName);
    }
    hooksByKey.set(key, existing);
  });

  const screenCollected = collectScreenApiUsage(frontendRoot);
  const screensByKey = new Map<string, string[]>();
  screenCollected.usages.forEach((usage) => {
    usage.endpoints.forEach((endpoint) => {
      const key = buildEndpointKey(endpoint.method, endpoint.path);
      const existing = screensByKey.get(key) ?? [];
      const label = usage.screen.label;
      if (!existing.includes(label)) {
        existing.push(label);
      }
      screensByKey.set(key, existing);
    });
  });

  const allKeys = new Set<string>([
    ...specMap.keys(),
    ...frontendByKey.keys(),
    ...hooksByKey.keys(),
    ...screensByKey.keys(),
  ]);

  const rows: ApiCoverageRow[] = [...allKeys]
    .sort()
    .map((key) => {
      const [method, ...pathParts] = key.split(' ');
      const path = pathParts.join(' ');
      const frontend = frontendByKey.get(key);
      const hookNames = hooksByKey.get(key) ?? [];
      const screenLabels = screensByKey.get(key) ?? [];
      const inSpec = specMap.has(key);
      const inFrontend = frontendByKey.has(key);
      const inHook = hookNames.length > 0;
      const inScreen = screenLabels.length > 0;

      return {
        key,
        method,
        path,
        summary:
          specMap.get(key) || frontend?.summary || hookMappings.find(
            (item) =>
              buildEndpointKey(item.method, item.path) === key,
          )?.summary || '',
        apiFunction: frontend?.functionName ?? '-',
        inSpec,
        inFrontend,
        inHook,
        inScreen,
        hookNames,
        screenLabels,
        status: resolveStatus(inSpec, inFrontend, inHook, inScreen),
      };
    });

  const directScreenBypass = rows.filter(
    (row) => row.inScreen && !row.inHook && row.inFrontend,
  );
  const hookOnlyRows = rows.filter(
    (row) => row.inHook && !row.inScreen && row.status === 'active',
  );

  const summary = {
    active: rows.filter((row) => row.status === 'active').length,
    dormant: rows.filter((row) => row.status === 'dormant').length,
    specOnly: rows.filter((row) => row.status === 'spec-only').length,
    frontendOnly: rows.filter((row) => row.status === 'frontend-only').length,
    orphanUsage: rows.filter((row) => row.status === 'orphan-usage').length,
    directBypass: directScreenBypass.length,
    hookOnly: hookOnlyRows.length,
  };

  return {
    generatedAt: new Date().toISOString(),
    specSource,
    specEndpointCount: specMap.size,
    frontendEndpointCount: frontendEndpoints.length,
    hookCount: hookMappings.length,
    screenWithApiCount: screenCollected.usages.filter(
      (usage) => usage.endpoints.length > 0,
    ).length,
    rows,
    directScreenBypass,
    hookOnlyRows,
    summary,
  };
}
