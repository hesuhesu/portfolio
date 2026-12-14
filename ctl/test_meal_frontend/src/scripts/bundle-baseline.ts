/**
 * @file 번들 baseline 갱신
 * @description bundle:analyze 산출물(stats.raw.json)을 baseline.raw.json으로 복사
 * @usage npm run bundle:baseline
 */
import path from 'path';
import {
  BUNDLE_STATS_BASELINE,
  BUNDLE_STATS_CURRENT,
  PROJECT_ROOT,
  copyStatsToBaseline,
} from './bundle-stats-utils';

async function main() {
  await copyStatsToBaseline();
  console.log(
    `✅ baseline updated: ${path.relative(PROJECT_ROOT, BUNDLE_STATS_BASELINE)}`,
  );
  console.log(
    `   (source: ${path.relative(PROJECT_ROOT, BUNDLE_STATS_CURRENT)})`,
  );
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : err);
  process.exit(1);
});
