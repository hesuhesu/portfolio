/**
 * @file Git pull 후 프론트(npm)·백엔드(Maven) 의존성 자동 동기화
 * @description package.json / package-lock.json / pom.xml 변경 시에만 install·resolve 실행
 */
import { createHash } from 'crypto';
import { spawnSync } from 'child_process';
import fs from 'fs';
import os from 'os';
import path from 'path';
import { fileURLToPath } from 'url';

const kitDir = path.dirname(fileURLToPath(import.meta.url));
const kitRoot = path.join(kitDir, '..');
const projectRoot = path.join(kitRoot, '..');
const configPath = path.join(kitRoot, 'project.config.json');

const args = new Set(process.argv.slice(2));
const dryRun = args.has('--dry-run');
const skipPull = args.has('--skip-pull');
const forceAll = args.has('--force');

function loadConfig() {
  if (!fs.existsSync(configPath)) return {};
  return JSON.parse(fs.readFileSync(configPath, 'utf-8'));
}

function detectBackendDir() {
  for (const name of fs.readdirSync(projectRoot, { withFileTypes: true })) {
    if (!name.isDirectory()) continue;
    if (fs.existsSync(path.join(projectRoot, name.name, 'pom.xml'))) {
      return name.name;
    }
  }
  return '';
}

function detectFrontendDir() {
  for (const name of fs.readdirSync(projectRoot, { withFileTypes: true })) {
    if (!name.isDirectory() || name.name === 'bat-kit') continue;
    const pkgPath = path.join(projectRoot, name.name, 'package.json');
    if (!fs.existsSync(pkgPath)) continue;
    const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf-8'));
    if (pkg.dependencies?.vite || pkg.devDependencies?.vite) return name.name;
  }
  return '';
}

function sha(filePath) {
  if (!fs.existsSync(filePath)) return null;
  return createHash('sha256').update(fs.readFileSync(filePath)).digest('hex');
}

function fingerprintGroup(baseDir, files) {
  const out = {};
  for (const file of files) {
    const full = path.join(baseDir, file);
    out[file] = sha(full);
  }
  return out;
}

function groupChanged(before, after) {
  return Object.keys(after).some((key) => before[key] !== after[key]);
}

function run(cmd, cwd, label) {
  console.log(`\n>> ${label}`);
  console.log(`   ${cmd}`);
  if (dryRun) {
    console.log('   (dry-run — 실행 생략)');
    return true;
  }
  const result = spawnSync(cmd, {
    cwd,
    shell: true,
    stdio: 'inherit',
    env: process.env,
  });
  if (result.status !== 0) {
    console.error(`\n[실패] ${label}`);
    return false;
  }
  return true;
}

function resolveJavaHome() {
  if (process.env.JAVA_HOME && fs.existsSync(path.join(process.env.JAVA_HOME, 'bin', 'java.exe'))) {
    return process.env.JAVA_HOME;
  }

  const ps1 = path.join(kitRoot, 'resolve-intellij-jdk.ps1');
  if (!fs.existsSync(ps1)) return null;

  const tempFile = path.join(os.tmpdir(), `pull-sync-jdk-${Date.now()}.txt`);
  const ps = spawnSync(
    'powershell',
    [
      '-NoProfile',
      '-NonInteractive',
      '-ExecutionPolicy',
      'Bypass',
      '-File',
      ps1,
      projectRoot,
    ],
    { encoding: 'utf-8' },
  );

  if (ps.status !== 0 || !ps.stdout?.trim()) {
    return null;
  }

  fs.writeFileSync(tempFile, ps.stdout.trim(), 'utf-8');
  const home = fs.readFileSync(tempFile, 'utf-8').trim();
  fs.unlinkSync(tempFile);
  return fs.existsSync(path.join(home, 'bin', 'java.exe')) ? home : null;
}

function clearDir(dirPath, label) {
  if (!fs.existsSync(dirPath)) return;
  console.log(`\n>> ${label}`);
  if (dryRun) {
    console.log('   (dry-run — 삭제 생략)');
    return;
  }
  fs.rmSync(dirPath, { recursive: true, force: true });
}

function gitPull() {
  if (skipPull) {
    console.log('\n[skip] git pull 생략 (--skip-pull)');
    return true;
  }

  if (!fs.existsSync(path.join(projectRoot, '.git'))) {
    console.error('[ERROR] Git 저장소가 아닙니다:', projectRoot);
    return false;
  }

  const branch = spawnSync('git', ['rev-parse', '--abbrev-ref', 'HEAD'], {
    cwd: projectRoot,
    encoding: 'utf-8',
  }).stdout?.trim();

  console.log(`\n========================================`);
  console.log(`Git pull (${branch || 'current branch'})`);
  console.log(`========================================`);

  if (dryRun) {
    console.log('(dry-run — git pull 생략)');
    return true;
  }

  let result = spawnSync('git', ['pull', '--ff-only'], {
    cwd: projectRoot,
    stdio: 'inherit',
  });

  if (result.status !== 0) {
    console.log('\n[WARN] fast-forward pull 실패 — 일반 pull 재시도...');
    result = spawnSync('git', ['pull'], { cwd: projectRoot, stdio: 'inherit' });
  }

  return result.status === 0;
}

function npmSync(targetDir, label, preferCi) {
  const lockPath = path.join(targetDir, 'package-lock.json');
  const useCi = preferCi && fs.existsSync(lockPath);
  const cmd = useCi ? 'npm ci' : 'npm install';
  return run(cmd, targetDir, `${label} (${useCi ? 'npm ci' : 'npm install'})`);
}

function mavenSync(backendDir) {
  const backendPath = path.join(projectRoot, backendDir);
  const mvnw = path.join(backendPath, 'mvnw.cmd');
  const mvnCmd = fs.existsSync(mvnw)
    ? 'mvnw.cmd dependency:resolve dependency:resolve-plugins -B'
    : 'mvn dependency:resolve dependency:resolve-plugins -B';

  const javaHome = resolveJavaHome();
  if (javaHome) {
    process.env.JAVA_HOME = javaHome;
    process.env.PATH = `${path.join(javaHome, 'bin')};${process.env.PATH}`;
    console.log(`\nJAVA_HOME: ${javaHome}`);
  } else {
    console.log('\n[WARN] JAVA_HOME 자동 설정 실패 — 시스템 Java/Maven 사용');
  }

  return run(mvnCmd, backendPath, `Maven 의존성 다운로드 (${backendDir})`);
}

function main() {
  const config = loadConfig();
  const projectName = config.projectName ?? path.basename(projectRoot);
  const frontendDir = config.frontendDir ?? detectFrontendDir();
  const backendDir = config.backendDir ?? detectBackendDir();
  const docGenDir = path.join(kitRoot, 'package');

  console.log('========================================');
  console.log(`${projectName} — pull + 의존성 동기화`);
  console.log('========================================');
  console.log(`프로젝트: ${projectRoot}`);
  console.log(`프론트:   ${frontendDir || '(없음)'}`);
  console.log(`백엔드:   ${backendDir || '(없음)'}`);
  if (dryRun) console.log('모드:     dry-run');
  if (forceAll) console.log('모드:     force (변경 없어도 재설치)');

  const npmFiles = ['package.json', 'package-lock.json'];
  const before = {
    frontend: frontendDir
      ? fingerprintGroup(path.join(projectRoot, frontendDir), npmFiles)
      : {},
    backend: backendDir
      ? { 'pom.xml': sha(path.join(projectRoot, backendDir, 'pom.xml')) }
      : {},
    docGen: fingerprintGroup(docGenDir, npmFiles),
  };

  if (!gitPull()) {
    process.exit(1);
  }

  const after = {
    frontend: frontendDir
      ? fingerprintGroup(path.join(projectRoot, frontendDir), npmFiles)
      : {},
    backend: backendDir
      ? { 'pom.xml': sha(path.join(projectRoot, backendDir, 'pom.xml')) }
      : {},
    docGen: fingerprintGroup(docGenDir, npmFiles),
  };

  let ok = true;

  const frontendChanged = forceAll || groupChanged(before.frontend, after.frontend);
  const backendChanged = forceAll || groupChanged(before.backend, after.backend);
  const docGenChanged = forceAll || groupChanged(before.docGen, after.docGen);

  console.log('\n========================================');
  console.log('변경 감지');
  console.log('========================================');
  console.log(`프론트 npm:  ${frontendChanged ? '변경됨 → 동기화' : '변경 없음'}`);
  console.log(`백엔드 pom:  ${backendChanged ? '변경됨 → Maven resolve' : '변경 없음'}`);
  console.log(`doc-gen npm: ${docGenChanged ? '변경됨 → 동기화' : '변경 없음'}`);

  if (frontendChanged && frontendDir) {
    const fePath = path.join(projectRoot, frontendDir);
    if (!npmSync(fePath, `프론트엔드 ${frontendDir}`, true)) ok = false;
    else {
      clearDir(path.join(fePath, 'node_modules', '.vite'), 'Vite 캐시 삭제');
    }
  }

  if (docGenChanged && fs.existsSync(path.join(docGenDir, 'package.json'))) {
    if (!npmSync(docGenDir, 'doc-gen-kit (bat-kit/package)', true)) ok = false;
  }

  if (backendChanged && backendDir) {
    if (!mavenSync(backendDir)) ok = false;
  }

  console.log('\n========================================');
  if (ok) {
    console.log('완료');
    if (!frontendChanged && !backendChanged && !docGenChanged && !forceAll) {
      console.log('의존성 파일 변경 없음 — install/Maven 생략됨');
    }
  } else {
    console.log('일부 단계 실패');
  }
  console.log('========================================\n');

  process.exit(ok ? 0 : 1);
}

main();
