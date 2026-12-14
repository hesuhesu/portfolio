/**
 * @file 번들 통계 경로·파일 유틸
 * @description bundle:analyze / bundle:baseline / bundle:compare / bundle:check 공통
 */
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const PROJECT_ROOT = path.resolve(__dirname, '..', '..');

export const BUNDLE_STATS_DIR = path.join(PROJECT_ROOT, 'bundle-stats');
export const BUNDLE_STATS_CURRENT = path.join(BUNDLE_STATS_DIR, 'stats.raw.json');
export const BUNDLE_STATS_BASELINE = path.join(
  BUNDLE_STATS_DIR,
  'baseline.raw.json',
);

/** 파일 존재 여부 (access 실패 시 false) */
export async function pathExists(p: string): Promise<boolean> {
  try {
    await fs.access(p);
    return true;
  } catch {
    return false;
  }
}

/** stats.raw.json → baseline.raw.json 복사 */
export async function copyStatsToBaseline(
  currentPath = BUNDLE_STATS_CURRENT,
  baselinePath = BUNDLE_STATS_BASELINE,
): Promise<void> {
  if (!(await pathExists(currentPath))) {
    throw new Error(
      `current stats not found: ${currentPath}\n먼저 'npm run bundle:analyze'를 실행하세요.`,
    );
  }

  await fs.mkdir(path.dirname(baselinePath), { recursive: true });
  await fs.copyFile(currentPath, baselinePath);
}
