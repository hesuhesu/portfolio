import fs from 'fs';
import path from 'path';

export type PackageDependency = {
  name: string;
  version: string;
  scope: 'dependencies' | 'devDependencies';
};

export type FrontendStackInfo = {
  name: string;
  version: string;
  packagePath: string;
  nodeEngine?: string;
  dependencies: PackageDependency[];
  devDependencies: PackageDependency[];
};

export type BackendDependency = {
  groupId: string;
  artifactId: string;
  version?: string;
  scope?: string;
};

export type BackendStackInfo = {
  artifactId: string;
  version: string;
  packaging?: string;
  javaVersion?: string;
  springBootVersion?: string;
  pomPath: string;
  dependencies: BackendDependency[];
};

const FRONTEND_HIGHLIGHTS = [
  'react',
  'react-dom',
  '@tanstack/react-query',
  'react-router-dom',
  'vite',
  'typescript',
  'axios',
  'zustand',
  '@mui/material',
  '@emotion/react',
  'ag-grid-react',
  'apexcharts',
];

const BACKEND_HIGHLIGHTS = [
  'spring-boot-starter-web',
  'spring-boot-starter-security',
  'mybatis-spring-boot-starter',
  'postgresql',
  'mysql',
  'mariadb',
  'springdoc-openapi-starter-webmvc-ui',
  'lombok',
];

function parseJsonDependencies(
  pkg: Record<string, unknown>,
  key: 'dependencies' | 'devDependencies',
): PackageDependency[] {
  const bucket = pkg[key];
  if (!bucket || typeof bucket !== 'object') return [];

  return Object.entries(bucket as Record<string, string>)
    .map(([name, version]) => ({ name, version, scope: key }))
    .sort((a, b) => a.name.localeCompare(b.name));
}

export function parseFrontendStack(frontendRoot: string): FrontendStackInfo | null {
  const packagePath = path.join(frontendRoot, 'package.json');
  if (!fs.existsSync(packagePath)) return null;

  const pkg = JSON.parse(fs.readFileSync(packagePath, 'utf-8')) as Record<
    string,
    unknown
  >;
  const engines = pkg.engines as Record<string, string> | undefined;

  const dependencies = parseJsonDependencies(pkg, 'dependencies');
  const devDependencies = parseJsonDependencies(pkg, 'devDependencies');

  const highlight = new Set(FRONTEND_HIGHLIGHTS);
  const sortHighlighted = (items: PackageDependency[]) =>
    [...items].sort((a, b) => {
      const aHit = highlight.has(a.name) ? 0 : 1;
      const bHit = highlight.has(b.name) ? 0 : 1;
      if (aHit !== bHit) return aHit - bHit;
      return a.name.localeCompare(b.name);
    });

  return {
    name: String(pkg.name ?? 'frontend'),
    version: String(pkg.version ?? '-'),
    packagePath,
    nodeEngine: engines?.node,
    dependencies: sortHighlighted(dependencies),
    devDependencies: sortHighlighted(devDependencies),
  };
}

function readXmlValue(source: string, tag: string): string | undefined {
  const match = source.match(new RegExp(`<${tag}>([^<]+)</${tag}>`));
  return match?.[1]?.trim();
}

function parsePomDependencies(source: string): BackendDependency[] {
  const dependencies: BackendDependency[] = [];
  const pattern = /<dependency>([\s\S]*?)<\/dependency>/g;
  let match: RegExpExecArray | null;

  while ((match = pattern.exec(source)) !== null) {
    const block = match[1];
    const groupId = readXmlValue(block, 'groupId');
    const artifactId = readXmlValue(block, 'artifactId');
    if (!groupId || !artifactId) continue;

    dependencies.push({
      groupId,
      artifactId,
      version: readXmlValue(block, 'version'),
      scope: readXmlValue(block, 'scope'),
    });
  }

  const highlight = new Set(BACKEND_HIGHLIGHTS);
  return dependencies.sort((a, b) => {
    const aHit = highlight.has(a.artifactId) ? 0 : 1;
    const bHit = highlight.has(b.artifactId) ? 0 : 1;
    if (aHit !== bHit) return aHit - bHit;
    return `${a.groupId}:${a.artifactId}`.localeCompare(
      `${b.groupId}:${b.artifactId}`,
    );
  });
}

export function parseBackendStack(backendRoot: string): BackendStackInfo | null {
  const pomPath = path.join(backendRoot, 'pom.xml');
  if (!fs.existsSync(pomPath)) return null;

  const source = fs.readFileSync(pomPath, 'utf-8');
  const parentVersion = source.match(
    /<parent>[\s\S]*?<version>([^<]+)<\/version>[\s\S]*?<\/parent>/,
  )?.[1];

  return {
    artifactId: readXmlValue(source, 'artifactId') ?? 'backend',
    version: readXmlValue(source, 'version') ?? '-',
    packaging: readXmlValue(source, 'packaging'),
    javaVersion: readXmlValue(source, 'java.version'),
    springBootVersion: parentVersion,
    pomPath,
    dependencies: parsePomDependencies(source),
  };
}
