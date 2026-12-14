/**
 * @file branch-delete.mjs
 * @description 로컬·리모트 브랜치 삭제
 */
import readline from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';

import {
  getCurrentBranch,
  getDefaultTargetBranch,
  listBranchesForDelete,
  switchToBranchSafe,
} from './git-utils.mjs';

function printDeleteList(branches, targetBranch) {
  console.log('\n========================================');
  console.log(' 브랜치 삭제');
  console.log(` 보호 브랜치: ${targetBranch} (삭제 시 추가 확인)`);
  console.log('----------------------------------------');

  if (branches.length === 0) {
    console.log(' 삭제 가능한 브랜치가 없습니다.');
  } else {
    branches.forEach((b, idx) => {
      const marks = [];
      if (b.current) marks.push('현재');
      if (b.protected) marks.push('보호');
      const scope = [b.local ? '로컬' : null, b.remote ? 'origin' : null].filter(Boolean).join('+') || '-';
      const markText = marks.length ? ` (${marks.join(', ')})` : '';
      console.log(`  [${idx + 1}] ${b.name}  [${scope}]${markText}`);
    });
  }

  console.log('----------------------------------------');
  console.log('  [q] 취소');
  console.log('========================================\n');
}

function formatRemoteDeleteError(stderr, branchName) {
  const text = stderr || '';
  if (/protected branch/i.test(text)) {
    return [
      `origin/${branchName} 은 GitLab 보호 브랜치라 리모트 삭제가 거부되었습니다.`,
      'Maintainer/Owner 권한이 있거나, GitLab 설정에서 보호를 해제해야 합니다.',
      '로컬 브랜치만 삭제하려면 삭제 범위에서 [1] 로컬만 을 선택하세요.',
    ].join('\n');
  }
  if (/not allowed/i.test(text)) {
    return `origin/${branchName} 삭제 권한이 없습니다. GitLab 프로젝트 권한을 확인하세요.`;
  }
  return text || `origin/${branchName} 삭제 실패`;
}

/**
 * @param {ReturnType<import('./git-utils.mjs').createRunGit>} runGit
 * @param {string} branchName
 * @param {'local' | 'remote' | 'both'} scope
 * @returns {{ results: string[], warnings: string[] }}
 */
export function deleteBranch(runGit, branchName, scope) {
  const current = getCurrentBranch(runGit);
  const targetBranch = getDefaultTargetBranch(runGit);
  const results = [];
  const warnings = [];

  if (branchName === current && (scope === 'local' || scope === 'both')) {
    if (branchName === targetBranch) {
      throw new Error(`현재 체크아웃된 보호 브랜치(${targetBranch})는 삭제할 수 없습니다.`);
    }
    switchToBranchSafe(runGit, { name: targetBranch, source: 'local' });
  }

  if (scope === 'local' || scope === 'both') {
    const merged = runGit(['branch', '--merged', targetBranch], { allowFail: true, silent: true }).out
      .split(/\r?\n/)
      .map((line) => line.replace(/^\*?\s*/, '').trim())
      .filter(Boolean);

    const isMerged = merged.includes(branchName);
    if (isMerged) {
      runGit(['branch', '-d', branchName]);
      results.push('로컬 삭제');
    } else {
      const force = runGit(['branch', '-D', branchName], { allowFail: true, silent: true });
      if (force.code !== 0) {
        throw new Error(
          `로컬 브랜치 삭제 실패 — ${targetBranch}에 머지되지 않았습니다. MR 머지 후 삭제하세요.`,
        );
      }
      results.push('로컬 강제 삭제 (-D)');
    }
  }

  if (scope === 'remote' || scope === 'both') {
    const remote = runGit(['push', 'origin', '--delete', branchName], { allowFail: true, silent: true });
    if (remote.code === 0) {
      results.push('origin 삭제');
    } else {
      const reason = formatRemoteDeleteError(`${remote.out}\n${remote.err}`, branchName);
      warnings.push(reason);
      if (scope === 'remote') {
        throw new Error(reason);
      }
    }
  }

  return { results, warnings };
}

async function confirmProtectedDelete(branchName) {
  const rl = readline.createInterface({ input, output });
  try {
    console.log(`\n⚠ 보호 브랜치 "${branchName}" 삭제는 위험합니다.`);
    const typed = (await rl.question('삭제하려면 브랜치 이름을 그대로 입력: ')).trim();
    return typed === branchName;
  } finally {
    rl.close();
  }
}

async function promptDeleteScope(branch) {
  const choices = [];
  if (branch.local) choices.push({ key: '1', scope: 'local', label: '로컬만' });
  if (branch.remote) choices.push({ key: '2', scope: 'remote', label: '리모트만 (origin)' });
  if (branch.local && branch.remote) choices.push({ key: '3', scope: 'both', label: '로컬 + 리모트' });

  console.log(`\n"${branch.name}" 삭제 범위:`);
  choices.forEach((c) => console.log(`  [${c.key}] ${c.label}`));
  console.log('  [q] 취소');

  const rl = readline.createInterface({ input, output });
  try {
    const answer = (await rl.question('선택: ')).trim().toLowerCase();
    if (answer === 'q' || answer === 'quit' || answer === 'n') return null;
    const picked = choices.find((c) => c.key === answer);
    return picked?.scope ?? null;
  } finally {
    rl.close();
  }
}

function reportDeleteOutcome(branchName, { results, warnings }) {
  if (results.length > 0) {
    console.log(`\nOK  ${branchName} — ${results.join(', ')}`);
  }
  if (warnings.length > 0) {
    console.log(`\n⚠ ${branchName} — 일부 삭제 실패:`);
    warnings.forEach((w) => console.log(`  ${w.split('\n').join('\n  ')}`));
  }
  if (results.length === 0 && warnings.length === 0) {
    console.log(`\n${branchName} — 삭제된 항목 없음`);
  }
}

/**
 * @param {ReturnType<import('./git-utils.mjs').createRunGit>} runGit
 * @returns {Promise<boolean>}
 */
export async function promptDeleteBranch(runGit) {
  const targetBranch = getDefaultTargetBranch(runGit);
  const branches = listBranchesForDelete(runGit);

  printDeleteList(branches, targetBranch);

  const rl = readline.createInterface({ input, output });
  let answer;
  try {
    answer = (await rl.question('삭제할 브랜치 번호 (q=취소): ')).trim().toLowerCase();
  } finally {
    rl.close();
  }

  if (answer === 'q' || answer === '') return false;

  const index = Number.parseInt(answer, 10);
  if (!Number.isFinite(index) || index < 1 || index > branches.length) {
    console.log('잘못된 선택입니다.');
    return false;
  }

  const branch = branches[index - 1];
  const scope = await promptDeleteScope(branch);
  if (!scope) return false;

  if (branch.protected) {
    const ok = await confirmProtectedDelete(branch.name);
    if (!ok) {
      console.log('삭제 취소');
      return false;
    }
  }

  try {
    const outcome = deleteBranch(runGit, branch.name, scope);
    reportDeleteOutcome(branch.name, outcome);
    return outcome.results.length > 0 || outcome.warnings.length > 0;
  } catch (err) {
    console.log(`\n삭제 실패: ${err.message}`);
    return false;
  }
}

/**
 * push/MR 후 작업 브랜치 정리 제안
 * @param {ReturnType<import('./git-utils.mjs').createRunGit>} runGit
 * @param {string} branchName
 * @param {string} targetBranch
 */
export async function promptCleanupBranchAfterPush(runGit, branchName, targetBranch) {
  if (branchName === targetBranch) return;

  const branch = listBranchesForDelete(runGit).find((b) => b.name === branchName);
  if (!branch) return;

  console.log('\n----------------------------------------');
  console.log(` 작업 브랜치 "${branchName}" 정리`);
  console.log('----------------------------------------');
  console.log(' MR 머지가 완료된 브랜치만 삭제하는 것을 권장합니다.');
  console.log('  [Enter] 로컬+리모트 삭제  [q] 유지');

  const rl = readline.createInterface({ input, output });
  let answer;
  try {
    answer = (await rl.question('선택: ')).trim().toLowerCase();
  } finally {
    rl.close();
  }

  if (answer !== '' && answer !== 'y' && answer !== 'yes') {
    console.log('브랜치를 유지합니다.');
    return;
  }

  try {
    const scope = branch.local && branch.remote ? 'both' : branch.local ? 'local' : 'remote';
    const outcome = deleteBranch(runGit, branchName, scope);
    switchToBranchSafe(runGit, { name: targetBranch, source: 'local' });
    reportDeleteOutcome(branchName, outcome);
    if (outcome.results.length > 0) {
      console.log(`(→ ${targetBranch} 전환)`);
    }
  } catch (err) {
    console.log(`브랜치 삭제 실패: ${err.message}`);
    console.log('MR 머지·권한을 확인한 뒤, bat-kit\\git.bat delete 로 다시 시도하세요.');
  }
}
