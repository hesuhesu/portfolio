#!/usr/bin/env node
/**
 * @file auto-push.mjs
 * @description 브랜치 선택 → pull → 커밋 메시지 제안·편집 → commit → push → (비-main) MR 생성
 */
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { promptCleanupBranchAfterPush } from './branch-delete.mjs';
import { generateCommitMessage, getChangeDiff } from './commit-message.mjs';
import { createMergeRequest } from './gitlab-mr.mjs';
import {
  createRunGit,
  getChangedFiles,
  getCurrentBranch,
  getDefaultTargetBranch,
  getUnmergedFiles,
  hasUnmergedPaths,
  popBranchSwitchStash,
  pullCurrentBranch,
  pushCurrentBranch,
} from './git-utils.mjs';
import { generateMrContent } from './mr-body.mjs';
import { printBranchInfo, promptForBranch } from './prompt-branch.mjs';
import { promptForCommit } from './prompt-commit.mjs';
import { promptForMr } from './prompt-mr.mjs';

const KIT_DIR = path.dirname(fileURLToPath(import.meta.url));
const PROJECT_ROOT = path.resolve(KIT_DIR, '..');
const runGit = createRunGit(PROJECT_ROOT);

const dryRun = process.argv.includes('--dry-run') || process.argv.includes('-DryRun');
const autoYes = process.argv.includes('--yes') || process.argv.includes('-y') || process.argv.includes('-Yes');

function step(msg) {
  console.log(`\n==> ${msg}`);
}

function ok(msg) {
  console.log(`OK  ${msg}`);
}

function stop(msg) {
  console.error(`\n중단: ${msg}`);
  process.exit(1);
}

async function maybeCreateMr({ branch, targetBranch, files, message, diffStat, diffPatch }) {
  if (branch === targetBranch) return;

  step('Merge Request 준비');
  const draft = generateMrContent({
    files,
    commitMessage: message,
    branch,
    targetBranch,
    diffStat,
    diffPatch,
  });

  let mrTitle = draft.title;
  let mrDescription = draft.description;

  if (!dryRun && !autoYes) {
    const confirmed = await promptForMr({
      title: draft.title,
      description: draft.description,
      sourceBranch: branch,
      targetBranch,
    });
    if (!confirmed) {
      ok('MR 생성 건너뜀');
      return;
    }
    mrTitle = confirmed.title;
    mrDescription = confirmed.description;
  } else if (dryRun) {
    console.log(`\nMR 제목: ${draft.title}`);
    console.log('MR 본문 미리보기 (앞 12줄):');
    draft.description.split(/\r?\n/).slice(0, 12).forEach((line) => console.log(`  ${line}`));
    ok('DryRun — MR 생성 생략');
    return;
  } else {
    console.log(`MR 제목: ${mrTitle}`);
  }

  try {
    const result = await createMergeRequest({
      projectRoot: PROJECT_ROOT,
      title: mrTitle,
      description: mrDescription,
      sourceBranch: branch,
      targetBranch,
      dryRun: false,
      runGit,
    });

    if (result.url) {
      ok(`${result.message}: ${result.url}`);
    } else {
      ok(result.message);
    }
  } catch (err) {
    console.error(`\nMR 생성 실패: ${err.message}`);
    console.error('push 는 완료되었습니다. MR 은 GitLab 웹에서 수동으로 생성해 주세요.');
  }

  if (!dryRun && !autoYes) {
    await promptCleanupBranchAfterPush(runGit, branch, targetBranch);
  }
}

async function main() {
  step('저장소 확인');
  const root = runGit(['rev-parse', '--show-toplevel'], { silent: true }).out;
  ok(`repo: ${root}`);

  step('브랜치 선택');
  let branchInfo;
  try {
    if (dryRun) {
      printBranchInfo(runGit);
      const current = getCurrentBranch(runGit);
      const target = getDefaultTargetBranch(runGit);
      branchInfo = {
        branch: current,
        targetBranch: target,
        isDefaultBranch: current === target,
        stashed: false,
      };
      ok(`dry-run: 현재 브랜치 ${branchInfo.branch}`);
    } else {
      branchInfo = await promptForBranch(runGit, { skipPrompt: autoYes });
      ok(`branch: ${branchInfo.branch}`);
    }
  } catch (err) {
    stop(`브랜치 작업 실패 — 전환·삭제·충돌을 확인하세요.\n${err.message}`);
  }

  const { branch, targetBranch, isDefaultBranch, stashed } = branchInfo;
  const willCreateMr = !isDefaultBranch;

  if (hasUnmergedPaths(runGit)) {
    const conflicted = getUnmergedFiles(runGit);
    stop(
      [
        '미해결 merge conflict 가 있습니다. pull 전에 충돌을 해결하세요.',
        '',
        ...conflicted.map((f) => `  • ${f}`),
        '',
        '해결 후: git add <파일> → git commit',
        '또는 작업 취소: git merge --abort',
      ].join('\n'),
    );
  }

  step('git pull');
  try {
    const pullMode = pullCurrentBranch(runGit);
    ok(pullMode === 'pull' ? 'pull 완료' : 'upstream 없음 — fetch 만 수행 (신규 브랜치)');
  } catch (err) {
    stop(`git pull 실패 — 충돌·네트워크·인증을 확인하세요.\n${err.message}`);
  }

  if (stashed) {
    step('stash 복원');
    try {
      popBranchSwitchStash(runGit);
      ok('미커밋 변경 복원 완료');
    } catch (err) {
      stop(err.message);
    }
  }

  const files = getChangedFiles(runGit);
  if (files.length === 0) {
    ok('커밋할 변경 없음 — push/MR 생략');
    return;
  }

  step('커밋 메시지 생성 (git diff)');
  const { diffStat, diffPatch } = getChangeDiff({ files, runGit });
  const suggestedMessage = generateCommitMessage({ files, runGit });

  let message = suggestedMessage;
  let filesToCommit = files;

  if (dryRun) {
    console.log('\n========================================');
    console.log(` 브랜치: ${branch}${willCreateMr ? ` → ${targetBranch} (MR 예정)` : ''}`);
    console.log(` 변경 파일 (${files.length})`);
    files.forEach((f) => console.log(`  • ${f}`));
    console.log('\n 제안 커밋 메시지:');
    console.log(`  ${suggestedMessage}`);
    console.log('========================================');
    ok('DryRun — add/commit/push 는 실행하지 않았습니다.');
    await maybeCreateMr({ branch, targetBranch, files, message: suggestedMessage, diffStat, diffPatch });
    return;
  }

  if (autoYes) {
    step('변경 요약 (--yes: 확인 생략)');
    files.forEach((f) => console.log(`  - ${f}`));
    console.log(`\n커밋 메시지: ${message}`);
  } else {
    step('커밋 확인 (메시지 검토·수정)');
    const confirmed = await promptForCommit({
      files,
      suggestedMessage,
      branch,
      targetBranch,
      willCreateMr,
    });
    if (!confirmed) {
      return;
    }
    message = confirmed.message;
    filesToCommit = confirmed.files;
  }

  step(`git add (${filesToCommit.length} files)`);
  runGit(['add', '--', ...filesToCommit]);
  ok('stage 완료');

  const staged = runGit(['diff', '--cached', '--name-only'], { silent: true }).out
    .split(/\r?\n/)
    .filter(Boolean);
  if (staged.length === 0) {
    ok('스테이징된 변경 없음 — commit/push 생략');
    return;
  }

  step('git commit');
  try {
    runGit(['commit', '-m', message]);
  } catch (err) {
    stop(`git commit 실패\n${err.message}`);
  }
  ok('commit 완료');

  step('git push');
  try {
    pushCurrentBranch(runGit, branch);
  } catch (err) {
    stop(`git push 실패 — 원격 변경 통합 후 다시 시도하세요.\n${err.message}`);
  }
  ok('push 완료');

  console.log(`\n완료: ${message}`);

  await maybeCreateMr({
    branch,
    targetBranch,
    files: filesToCommit,
    message,
    diffStat,
    diffPatch,
  });
}

main().catch((err) => {
  stop(err?.message ?? String(err));
});
