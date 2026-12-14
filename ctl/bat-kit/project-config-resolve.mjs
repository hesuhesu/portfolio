/**
 * @file bat-kit 통합 설정 해석
 * @description project.config.json 단일 설정에서 docs / war / 공통 경로 값을 읽습니다.
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const kitDir = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.join(kitDir, '..');
const configPath = path.join(kitDir, 'project.config.json');
const key = process.argv[2];

const KIT_FOLDER_NAMES = new Set(['bat-kit']);

function loadConfig() {
  if (!fs.existsSync(configPath)) {
    return {};
  }
  return JSON.parse(fs.readFileSync(configPath, 'utf-8'));
}

function readPackageJson(packageJsonPath) {
  try {
    return JSON.parse(fs.readFileSync(packageJsonPath, 'utf-8'));
  } catch {
    return null;
  }
}

function isFrontendPackage(pkg) {
  if (!pkg) return false;
  return Boolean(
    pkg.scripts?.docs ||
      pkg.scripts?.['docs:gen'] ||
      pkg.dependencies?.['@g9soft/doc-gen'] ||
      pkg.devDependencies?.['@g9soft/doc-gen'] ||
      pkg.dependencies?.vite ||
      pkg.devDependencies?.vite,
  );
}

function detectFrontendDir() {
  const entries = fs.readdirSync(projectRoot, { withFileTypes: true });
  for (const entry of entries) {
    if (!entry.isDirectory() || KIT_FOLDER_NAMES.has(entry.name)) continue;
    const packageJsonPath = path.join(projectRoot, entry.name, 'package.json');
    if (!fs.existsSync(packageJsonPath)) continue;
    const pkg = readPackageJson(packageJsonPath);
    if (isFrontendPackage(pkg)) return entry.name;
  }
  return '';
}

function detectBackendDir() {
  const entries = fs.readdirSync(projectRoot, { withFileTypes: true });
  for (const entry of entries) {
    if (!entry.isDirectory()) continue;
    if (fs.existsSync(path.join(projectRoot, entry.name, 'pom.xml'))) {
      return entry.name;
    }
  }
  return '';
}

const config = loadConfig();

const resolvers = {
  projectName: () => config.projectName ?? path.basename(projectRoot),
  frontendDir: () => config.frontendDir ?? detectFrontendDir(),
  backendDir: () => config.backendDir ?? detectBackendDir(),
  deployDir: () => config.deployDir ?? 'deploy',
  frontendBuildScript: () => config.frontendBuildScript ?? 'build:prod',
  outDir: () => config.outDir ?? '산출물',
  specUrl: () => config.specUrl ?? '',
};

const value = resolvers[key]?.() ?? config[key];

if (value === undefined || value === null || value === '') {
  process.stdout.write('');
} else {
  process.stdout.write(String(value));
}
