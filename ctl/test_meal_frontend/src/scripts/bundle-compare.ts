import fs from 'fs/promises';
import path from 'path';
import {
  BUNDLE_STATS_BASELINE,
  BUNDLE_STATS_CURRENT,
  PROJECT_ROOT,
  pathExists,
} from './bundle-stats-utils';

type Options = {
  baselinePath: string;
  currentPath: string;
  warnKb: number;
  failKb: number;
};

function toBytesLabel(bytes: number) {
  const kb = bytes / 1024;
  const mb = kb / 1024;
  if (mb >= 1) return `${mb.toFixed(2)} MB`;
  if (kb >= 1) return `${kb.toFixed(1)} KB`;
  return `${bytes} B`;
}

function parseArgs(argv: string[]): Options {
  const defaults: Options = {
    baselinePath: BUNDLE_STATS_BASELINE,
    currentPath: BUNDLE_STATS_CURRENT,
    warnKb: 256,
    failKb: 1024,
  };

  const opt = { ...defaults };

  for (let i = 2; i < argv.length; i++) {
    const a = argv[i];
    const next = argv[i + 1];
    if (a === '--baseline' && next) {
      opt.baselinePath = path.resolve(PROJECT_ROOT, next);
      i++;
      continue;
    }
    if (a === '--current' && next) {
      opt.currentPath = path.resolve(PROJECT_ROOT, next);
      i++;
      continue;
    }
    if (a === '--warn-kb' && next) {
      opt.warnKb = Number(next);
      i++;
      continue;
    }
    if (a === '--fail-kb' && next) {
      opt.failKb = Number(next);
      i++;
      continue;
    }
  }

  return opt;
}

function sumTreeValue(node: any): number {
  if (!node || typeof node !== 'object') return 0;
  if (typeof node.value === 'number') return node.value;
  if (Array.isArray(node.children)) {
    return node.children.reduce((acc: any, c: any) => acc + sumTreeValue(c), 0);
  }
  return 0;
}

function sumByKeysDeep(obj: any, keys: string[]): number {
  let total = 0;
  const stack: any[] = [obj];
  const visited = new Set<any>();

  while (stack.length) {
    const cur = stack.pop();
    if (!cur || typeof cur !== 'object') continue;
    if (visited.has(cur)) continue;
    visited.add(cur);

    for (const k of keys) {
      const v = (cur as any)[k];
      if (typeof v === 'number' && Number.isFinite(v)) total += v;
    }

    if (Array.isArray(cur)) {
      cur.forEach((x) => stack.push(x));
      continue;
    }

    for (const v of Object.values(cur)) stack.push(v);
  }

  return total;
}

function extractTotalBytes(raw: any): number {
  // rollup-plugin-visualizer raw-data는 tree 구조(D3) 또는 modules 리스트 형태로 나올 수 있어 방어적으로 처리
  if (raw?.tree) {
    const v = sumTreeValue(raw.tree);
    if (v > 0) return v;
  }

  // key 기반 fallback (버전별로 필드명이 조금 다름)
  const candidateKeys = [
    'renderedLength',
    'renderedSize',
    'size',
    'length',
    'gzipSize',
    'brotliSize',
    'gzipLength',
    'brotliLength',
  ];

  const total = sumByKeysDeep(raw, candidateKeys);
  return total;
}

async function readJson(p: string) {
  const text = await fs.readFile(p, 'utf8');
  return JSON.parse(text);
}

async function main() {
  const opt = parseArgs(process.argv);

  if (!(await pathExists(opt.currentPath))) {
    console.error(`❌ current stats not found: ${opt.currentPath}`);
    console.error(`   먼저 'npm run bundle:analyze'를 실행해 stats를 생성하세요.`);
    process.exit(1);
  }

  if (!(await pathExists(opt.baselinePath))) {
    console.error(`❌ baseline stats not found: ${opt.baselinePath}`);
    console.error(`   기준 생성: npm run bundle:baseline`);
    process.exit(1);
  }

  const current = await readJson(opt.currentPath);
  const baseline = await readJson(opt.baselinePath);

  const currentBytes = extractTotalBytes(current);
  const baselineBytes = extractTotalBytes(baseline);

  const diffBytes = currentBytes - baselineBytes;
  const diffKb = diffBytes / 1024;

  const sign = diffBytes > 0 ? '+' : '';
  console.log('📦 bundle:compare');
  console.log(
    `- baseline: ${toBytesLabel(baselineBytes)} (${opt.baselinePath})`,
  );
  console.log(`- current : ${toBytesLabel(currentBytes)} (${opt.currentPath})`);
  console.log(
    `- diff    : ${sign}${toBytesLabel(diffBytes)} (${sign}${diffKb.toFixed(1)} KB)`,
  );

  if (diffKb >= opt.failKb) {
    console.error(
      `\n❌ 증가량이 fail 기준(${opt.failKb} KB) 이상입니다. (현재: +${diffKb.toFixed(
        1,
      )} KB)`,
    );
    process.exit(1);
  }

  if (diffKb >= opt.warnKb) {
    console.warn(
      `\n⚠️ 증가량이 warn 기준(${opt.warnKb} KB) 이상입니다. (현재: +${diffKb.toFixed(
        1,
      )} KB)`,
    );
    return;
  }

  console.log('\n✅ 기준 대비 번들 증가량이 허용 범위입니다.');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
