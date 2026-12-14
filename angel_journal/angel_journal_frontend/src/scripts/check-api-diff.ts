import fs from 'fs';

import path from 'path';
import readline from 'readline';
import { fileURLToPath } from 'url';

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

  const diff = diffObjects(prev, curr);

  if (diff.added.length || diff.removed.length || diff.changed.length) {
    console.log('\n🚨 API 변경 감지됨:\n');

    if (diff.added.length) {
      console.log('\n➕ 추가됨');
      diff.added.forEach((v) => console.log('  +', v));
    }

    if (diff.removed.length) {
      console.log('\n❌ 삭제됨');
      diff.removed.forEach((v) => console.log('  -', v));
    }

    if (diff.changed.length) {
      console.log('\n⚠️ 변경됨');
      diff.changed.forEach((v) => console.log('  *', v));
    }

    // ⭐ 여기 추가
    const answer = await askQuestion(
      '\n👉 기준 스펙을 현재로 덮어쓰시겠습니까? (y/n): ',
    );

    if (answer === 'y') {
      fs.writeFileSync(PREV, JSON.stringify(curr, null, 2));
      console.log('✅ 기준 API 스펙이 현재 기준으로 업데이트되었습니다.');
      process.exit(0);
    } else {
      console.log('❌ 변경 유지 (커밋 중단)');
      process.exit(1);
    }
  } else {
    console.log('✅ API 변경 없음');
  }
}

run();
