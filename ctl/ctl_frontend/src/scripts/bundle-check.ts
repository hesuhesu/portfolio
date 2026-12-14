/**
 * @file 번들 체크 원커맨드
 * @description bundle:analyze → baseline 없으면 생성 → compare
 * @usage npm run bundle:check
 */
import { spawn } from 'child_process';
import path from 'path';
import {
  BUNDLE_STATS_BASELINE,
  BUNDLE_STATS_CURRENT,
  PROJECT_ROOT,
  copyStatsToBaseline,
  pathExists,
} from './bundle-stats-utils';

function run(cmd: string, args: string[], cwd: string) {
  return new Promise<void>((resolve, reject) => {
    const child = spawn(cmd, args, {
      cwd,
      stdio: 'inherit',
      shell: process.platform === 'win32',
      env: process.env,
    });

    child.on('error', reject);
    child.on('exit', (code) => {
      if (code === 0) resolve();
      else reject(new Error(`${cmd} exited with code ${code}`));
    });
  });
}

async function main() {
  // 1) 분석용 빌드 (stats.html + stats.raw.json 생성)
  console.log('📦 bundle:check - generating bundle stats...');
  await run('npm', ['run', 'bundle:analyze'], PROJECT_ROOT);

  if (!(await pathExists(BUNDLE_STATS_CURRENT))) {
    console.error(`❌ stats not found after analyze: ${BUNDLE_STATS_CURRENT}`);
    process.exit(1);
  }

  // 2) baseline 없으면 자동 생성
  if (!(await pathExists(BUNDLE_STATS_BASELINE))) {
    await copyStatsToBaseline();
    console.log(
      `🆕 baseline created: ${path.relative(PROJECT_ROOT, BUNDLE_STATS_BASELINE)}`,
    );
    console.log('✅ bundle:check complete (baseline initialized).');
    return;
  }

  // 3) baseline이 있으면 compare
  console.log('🔍 bundle:check - comparing against baseline...');
  await run('npm', ['run', 'bundle:compare'], PROJECT_ROOT);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
