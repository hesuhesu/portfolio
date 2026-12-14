import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const kitDir = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.join(kitDir, '..');
const key = process.argv[2];

const jsonPath = path.join(kitDir, 'doc-generation.config.json');

function loadConfig() {
  if (!fs.existsSync(jsonPath)) {
    return {};
  }

  return JSON.parse(fs.readFileSync(jsonPath, 'utf-8'));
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

function detectFrontendDir(projectRoot) {
  const entries = fs.readdirSync(projectRoot, { withFileTypes: true });

  for (const entry of entries) {
    if (!entry.isDirectory()) continue;

    const packageJsonPath = path.join(projectRoot, entry.name, 'package.json');
    if (!fs.existsSync(packageJsonPath)) continue;

    const pkg = readPackageJson(packageJsonPath);
    if (isFrontendPackage(pkg)) {
      return entry.name;
    }
  }

  return '';
}

function detectBackendDir(projectRoot) {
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
  frontendDir: () => config.frontendDir ?? detectFrontendDir(rootDir),
  backendDir: () => config.backendDir ?? detectBackendDir(rootDir),
  projectName: () => config.projectName ?? path.basename(rootDir),
};

const value = resolvers[key]?.() ?? config[key];

if (value === undefined || value === null || value === '') {
  process.stdout.write('');
} else {
  process.stdout.write(String(value));
}
