/**
 * @file prompt-branch.mjs
 * @description 브랜치 선택·신규 생성 프롬프트
 */
import readline from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';

import {
  getCurrentBranch,
  getDefaultTargetBranch,
  listBranchOptions,
  switchToBranch,
  switchToBranchSafe,
  validateBranchName,
} from './git-utils.mjs';
import { promptDeleteBranch } from './branch-delete.mjs';

function printBranchList({ current, options, targetBranch }) {
  console.log('\n========================================');
  console.log(` 현재 브랜치: ${current}`);
  console.log(` MR 대상(기본): ${targetBranch}`);
  console.log('----------------------------------------');

  if (options.length === 0) {
    console.log(' (등록된 브랜치 없음)');
  } else {
    options.forEach((opt, idx) => {
      const mark = opt.current ? '*' : ' ';
      const tag = opt.source === 'remote' ? ' (origin)' : '';
      console.log(`  [${idx + 1}] ${mark} ${opt.name}${tag}`);
    });
  }

  console.log('----------------------------------------');
  console.log('  [n] 신규 브랜치 생성');
  console.log('  [d] 브랜치 삭제');
  console.log(`  [Enter] 현재 브랜치 유지 (${current})`);
  console.log('========================================\n');
}

async function promptNewBranch(runGit, current, targetBranch) {
  const rl = readline.createInterface({ input, output });

  try {
    while (true) {
      const name = (await rl.question('새 브랜치 이름 (예: feature/기능명): ')).trim();
      const err = validateBranchName(name);
      if (err) {
        console.log(`  ! ${err}\n`);
        continue;
      }

      const baseHint = `기준 브랜치 [Enter=${targetBranch}, c=현재(${current})]: `;
      const baseAnswer = (await rl.question(baseHint)).trim().toLowerCase();
      let base = targetBranch;
      if (baseAnswer === 'c' || baseAnswer === 'current') {
        base = current;
      } else if (baseAnswer !== '') {
        base = baseAnswer;
      }

      return { name, source: 'new', base };
    }
  } finally {
    rl.close();
  }
}

/**
 * @param {ReturnType<import('./git-utils.mjs').createRunGit>} runGit
 * @param {{ skipPrompt?: boolean }} [options]
 * @returns {Promise<{ branch: string, targetBranch: string, isDefaultBranch: boolean, stashed: boolean }>}
 */
export async function promptForBranch(runGit, { skipPrompt = false } = {}) {
  const targetBranch = getDefaultTargetBranch(runGit);
  const { current, options } = listBranchOptions(runGit);

  if (skipPrompt) {
    return { branch: current, targetBranch, isDefaultBranch: current === targetBranch, stashed: false };
  }

  printBranchList({ current, options, targetBranch });

  const rl = readline.createInterface({ input, output });
  let answer;
  try {
    answer = (await rl.question('브랜치 선택: ')).trim();
  } finally {
    rl.close();
  }

  if (answer === '' || answer.toLowerCase() === 'c' || answer.toLowerCase() === 'current') {
    return { branch: current, targetBranch, isDefaultBranch: current === targetBranch, stashed: false };
  }

  if (answer.toLowerCase() === 'n' || answer.toLowerCase() === 'new') {
    const created = await promptNewBranch(runGit, current, targetBranch);
    const { branch, stashed } = switchToBranchSafe(runGit, created);
    return { branch, targetBranch, isDefaultBranch: branch === targetBranch, stashed };
  }

  if (answer.toLowerCase() === 'd' || answer.toLowerCase() === 'delete') {
    try {
      await promptDeleteBranch(runGit);
    } catch (err) {
      console.log(`\n브랜치 삭제 중 오류: ${err.message}`);
    }
    return promptForBranch(runGit);
  }

  const index = Number.parseInt(answer, 10);
  if (!Number.isFinite(index) || index < 1 || index > options.length) {
    console.log(`\n잘못된 선택입니다. 현재 브랜치(${current})를 유지합니다.\n`);
    return { branch: current, targetBranch, isDefaultBranch: current === targetBranch, stashed: false };
  }

  const selected = options[index - 1];
  const { branch, stashed } = switchToBranchSafe(runGit, {
    name: selected.name,
    source: selected.source,
  });

  return { branch, targetBranch, isDefaultBranch: branch === targetBranch, stashed };
}

/**
 * dry-run용 브랜치 정보만 출력
 * @param {ReturnType<import('./git-utils.mjs').createRunGit>} runGit
 */
export function printBranchInfo(runGit) {
  const targetBranch = getDefaultTargetBranch(runGit);
  const current = getCurrentBranch(runGit);
  const { options } = listBranchOptions(runGit);
  printBranchList({ current, options, targetBranch });
}
