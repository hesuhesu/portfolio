import fs from 'fs';

import path from 'path';
import readline from 'readline';
import { fileURLToPath } from 'url';
import { prettyPrintDiff } from './generate-api-layer/diffFormatter';
import {
  buildPathMap,
  buildSchemaUsageMap,
} from './generate-api-layer/schemaMap';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ⭐ scripts 기준으로 경로 잡기
const CURRENT = path.resolve(__dirname, '../apis/current-api.json');
const PREV = path.resolve(__dirname, '../apis/api-spec.json');
type DiffResult = {
  added: string[];
  removed: string[];
  changed: string[];
};

function askQuestion(question: string): Promise<string> {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  return new Promise((resolve) => {
    rl.question(question, (answer) => {
      rl.close();
      resolve(answer.trim().toLowerCase());
    });
  });
}

function diffObjects(prev: any, curr: any, path = ''): DiffResult {
  const result: DiffResult = {
    added: [],
    removed: [],
    changed: [],
  };

  const keys = new Set([
    ...Object.keys(prev || {}),
    ...Object.keys(curr || {}),
  ]);

  keys.forEach((key) => {
    const newPath = path ? `${path}.${key}` : key;

    if (!(key in prev)) {
      result.added.push(newPath);
      return;
    }

    if (!(key in curr)) {
      result.removed.push(newPath);
      return;
    }

    const prevVal = prev[key];
    const currVal = curr[key];

    const bothArray = Array.isArray(prevVal) && Array.isArray(currVal);

    if (bothArray) {
      if (JSON.stringify(prevVal) !== JSON.stringify(currVal)) {
        result.changed.push(
          `${newPath}\n  └─ ${JSON.stringify(prevVal)} → ${JSON.stringify(currVal)}`,
        );
      }
      return;
    }

    const bothObject =
      typeof prevVal === 'object' &&
      typeof currVal === 'object' &&
      prevVal !== null &&
      currVal !== null;

    if (bothObject) {
      const child = diffObjects(prevVal, currVal, newPath);

      result.added.push(...child.added);
      result.removed.push(...child.removed);
      result.changed.push(...child.changed);
    } else if (prevVal !== currVal) {
      result.changed.push(
        `${newPath}\n  └─ ${JSON.stringify(prevVal)} → ${JSON.stringify(currVal)}`,
      );
    }
  });

  return result;
}

function normalize(value: any): any {
  if (Array.isArray(value)) {
    return [...value].sort();
  }

  if (value && typeof value === 'object') {
    return Object.keys(value)
      .sort()
      .reduce((acc, key) => {
        acc[key] = normalize(value[key]);
        return acc;
      }, {} as any);
  }

  return value;
}
function shouldIgnorePath(path: string): boolean {
  const ignorePatterns = [
    /\.operationId$/,
    /\.description$/,
    /\.summary$/,
    /\.example$/,
    /\.examples$/,
  ];

  return ignorePatterns.some((pattern) => pattern.test(path));
}
function filterMeaningfulDiff(diff: DiffResult): DiffResult {
  const filterList = (list: string[]) =>
    list.filter((item) => {
      const path = item.split('\n')[0];
      return !shouldIgnorePath(path);
    });

  return {
    added: filterList(diff.added),
    removed: filterList(diff.removed),
    changed: filterList(diff.changed),
  };
}

async function run() {
  if (!fs.existsSync(CURRENT)) {
    console.log('❌ current-api.json 없음 (먼저 generate 실행)');
    return;
  }

  const curr = JSON.parse(fs.readFileSync(CURRENT, 'utf-8'));

  if (!fs.existsSync(PREV)) {
    fs.writeFileSync(PREV, JSON.stringify(curr, null, 2));
    console.log('🆕 기준 API 스펙 생성됨. 최신 버전');
    return;
  }

  const prev = JSON.parse(fs.readFileSync(PREV, 'utf-8'));

  const normalizedPrev = normalize(prev);
  const normalizedCurr = normalize(curr);

  const rawDiff = diffObjects(normalizedPrev, normalizedCurr);

  const diff = filterMeaningfulDiff(rawDiff);

  console.log('diff raw =>', JSON.stringify(diff, null, 2));
  const usageMap = buildSchemaUsageMap(curr);
  const pathMap = buildPathMap(curr);

  // 변경 사항이 있는 경우만 출력
  const hasChanges =
    diff.added.length || diff.removed.length || diff.changed.length;

  if (!hasChanges) {
    console.log('✅ 변경 사항 없음. 기준 API 스펙은 최신 상태입니다.');
    return;
  }

  // 👇 완전 체크 -> 일단 주석처리
  // console.log('usageMap keys:', Object.keys(usageMap));

  console.log('\n🚨 API 변경 감지됨:\n');
  prettyPrintDiff(diff, usageMap, pathMap);

  // prettyPrintDiff 이후
  const answer = await askQuestion(
    '\n💾 기준 API 스펙을 현재 버전으로 갱신할까요? (y/n): ',
  );

  if (answer === 'y') {
    fs.writeFileSync(PREV, JSON.stringify(curr, null, 2));
    console.log('✅ 기준 API 스펙 갱신 완료');
  }
}

run();
