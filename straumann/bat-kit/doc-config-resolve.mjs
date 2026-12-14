/**
 * @file 문서 생성 설정 해석 (bat-kit)
 * @description project.config.json 을 doc-generation 형식으로 노출
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const kitDir = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.join(kitDir, '..');
const key = process.argv[2];

const configPath = path.join(kitDir, 'project.config.json');
const legacyPath = path.join(kitDir, 'doc-generation.config.json');

function loadConfig() {
  if (fs.existsSync(configPath)) {
    return JSON.parse(fs.readFileSync(configPath, 'utf-8'));
  }
  if (fs.existsSync(legacyPath)) {
    return JSON.parse(fs.readFileSync(legacyPath, 'utf-8'));
  }
  return {};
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

const KIT_FOLDER_NAMES = new Set(['bat-kit']);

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
  outDir: () => config.outDir ?? '산출물',
  frontendDir: () => config.frontendDir ?? detectFrontendDir(),
  backendDir: () => config.backendDir ?? detectBackendDir(),
  projectName: () => config.projectName ?? path.basename(projectRoot),
  specUrl: () => config.specUrl ?? '',
};

const value = resolvers[key]?.() ?? config[key];

if (value === undefined || value === null || value === '') {
  process.stdout.write('');
} else {
  process.stdout.write(String(value));
}
