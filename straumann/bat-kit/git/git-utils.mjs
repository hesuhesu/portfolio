/**
 * @file git-utils.mjs
 * @description bat-kit/git 공통 git 유틸
 */
import { spawnSync } from 'node:child_process';

/** 자동 커밋 대상에서 제외할 경로 */
export const EXCLUDE_PREFIXES = [
  'node_modules/',
  'server-monitor-kit/package/node_modules/',
  'bat-kit/package/node_modules/',
];
export const EXCLUDE_SUFFIXES = ['/target/', '\\target\\'];

/** @param {string} projectRoot */
export function createRunGit(projectRoot) {
  return function runGit(args, { allowFail = false, silent = false } = {}) {
    const result = spawnSync('git', args, {
      cwd: projectRoot,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'pipe'],
    });

    const stdout = result.stdout?.trim() ?? '';
    const stderr = result.stderr?.trim() ?? '';
    if (!silent) {
      const out = `${stdout}${stderr ? `\n${stderr}` : ''}`.trim();
      if (out) console.log(out);
    }

    if (result.status !== 0 && !allowFail) {
      throw new Error(`git ${args.join(' ')} (exit ${result.status})`);
    }

    return { code: result.status ?? 1, out: stdout, err: stderr };
  };
}

function parseStatusLine(line) {
  const trimmed = line.trimEnd();
  if (trimmed.length < 3) return trimmed;

  let i = 2;
  while (i < trimmed.length && trimmed[i] === ' ') i += 1;

  let raw = trimmed.slice(i).trim();
  if (raw.includes(' -> ')) {
    raw = raw.split(' -> ').pop().trim();
  }
  return raw.replace(/^"|"$/g, '');
}

function isExcludedFile(filePath) {
  const normalized = filePath.replace(/\\/g, '/');
  if (EXCLUDE_PREFIXES.some((p) => normalized.startsWith(p) || normalized.includes(`/${p}`))) {
    return true;
  }
  return EXCLUDE_SUFFIXES.some((s) => normalized.includes(s.replace(/\\/g, '/')));
}

/** @param {ReturnType<createRunGit>} runGit */
export function getChangedFiles(runGit) {
  const { out } = runGit(['status', '--porcelain'], { silent: true });
  if (!out) return [];

  const files = [];
  for (const line of out.split(/\r?\n/)) {
    if (!line.trim()) continue;
    const file = parseStatusLine(line);
    if (!isExcludedFile(file)) {
      files.push(file);
    }
  }
  return [...new Set(files)];
}

/** @param {ReturnType<createRunGit>} runGit */
export function getCurrentBranch(runGit) {
  return runGit(['rev-parse', '--abbrev-ref', 'HEAD'], { silent: true }).out;
}

/** @param {ReturnType<createRunGit>} runGit */
export function hasUnmergedPaths(runGit) {
  const out = runGit(['status', '--porcelain'], { silent: true }).out;
  if (!out) return false;
  return out.split(/\r?\n/).some((line) => /^.U|U.|AA|DD|DU|UD/.test(line));
}

/** @param {ReturnType<createRunGit>} runGit */
export function getUnmergedFiles(runGit) {
  const out = runGit(['status', '--porcelain'], { silent: true }).out;
  if (!out) return [];

  const files = [];
  for (const line of out.split(/\r?\n/)) {
    if (!line.trim()) continue;
    const xy = line.slice(0, 2);
    if (xy.includes('U') || xy === 'AA' || xy === 'DD' || xy === 'DU' || xy === 'UD') {
      files.push(line.slice(3).trim().replace(/^"|"$/g, ''));
    }
  }
  return files;
}

/** push 거절(non-fast-forward) 여부 */
function isPushRejected(result) {
  const text = `${result.out}\n${result.err}`;
  return /rejected|fetch first|non-fast-forward|failed to push some refs/i.test(text);
}

/** upstream 없음 여부 */
function needsUpstreamPush(result) {
  const text = `${result.out}\n${result.err}`;
  return /no upstream|set upstream|has no upstream/i.test(text);
}

/**
 * commit 후 push — 원격이 앞서 있으면 pull --rebase 후 재시도
 * @param {ReturnType<createRunGit>} runGit
 * @param {string} branch
 */
export function pushCurrentBranch(runGit, branch) {
  runGit(['fetch', 'origin'], { allowFail: true, silent: true });

  const hasUpstream =
    runGit(['rev-parse', '--abbrev-ref', '@{upstream}'], { allowFail: true, silent: true }).code === 0;

  if (hasUpstream) {
    const behind = Number(
      runGit(['rev-list', '--count', 'HEAD..@{upstream}'], { allowFail: true, silent: true }).out || '0',
    );
    if (behind > 0) {
      console.log(`원격보다 ${behind}커밋 뒤처짐 — pull --rebase 후 push`);
      runGit(['pull', '--rebase']);
    }
  }

  let push = runGit(['push'], { allowFail: true, silent: true });
  if (push.code === 0) return;

  if (needsUpstreamPush(push)) {
    runGit(['push', '-u', 'origin', 'HEAD']);
    return;
  }

  if (isPushRejected(push)) {
    console.log('push 거절 — pull --rebase 후 재시도합니다...');
    if (hasUpstream) {
      runGit(['pull', '--rebase']);
    } else {
      runGit(['pull', '--rebase', 'origin', branch]);
      runGit(['push', '-u', 'origin', 'HEAD']);
      return;
    }

    push = runGit(['push'], { allowFail: true, silent: true });
    if (push.code === 0) return;
  }

  const retry = runGit(['push', '-u', 'origin', 'HEAD'], { allowFail: true, silent: true });
  if (retry.code === 0) return;

  const reason = retry.err || retry.out || push.err || push.out || 'git push 실패';
  throw new Error(reason);
}

/** @param {ReturnType<createRunGit>} runGit */
export function pullCurrentBranch(runGit) {
  const hasUpstream =
    runGit(['rev-parse', '--abbrev-ref', '@{upstream}'], { allowFail: true, silent: true }).code === 0;

  if (hasUpstream) {
    runGit(['pull']);
    return 'pull';
  }

  // 신규 브랜치는 upstream 이 없어 pull 이 실패하므로 fetch 만 수행
  runGit(['fetch', 'origin'], { allowFail: true, silent: true });
  return 'fetch-only';
}

/** @param {ReturnType<createRunGit>} runGit */
export function getDefaultTargetBranch(runGit) {
  const symbolic = runGit(['symbolic-ref', 'refs/remotes/origin/HEAD'], {
    allowFail: true,
    silent: true,
  }).out;
  if (symbolic) {
    return symbolic.replace('refs/remotes/origin/', '');
  }
  return 'main';
}

/** @param {ReturnType<createRunGit>} runGit */
export function listBranchOptions(runGit) {
  runGit(['fetch', '--prune'], { allowFail: true, silent: true });

  const current = getCurrentBranch(runGit);
  const local = runGit(['branch', '--format=%(refname:short)'], { silent: true }).out
    .split(/\r?\n/)
    .filter(Boolean);

  const remoteOnly = runGit(['branch', '-r', '--format=%(refname:short)'], { silent: true }).out
    .split(/\r?\n/)
    .filter((b) => b.startsWith('origin/') && !b.endsWith('/HEAD'))
    .map((b) => b.replace(/^origin\//, ''))
    .filter((b) => !local.includes(b));

  const options = [];
  for (const name of local) {
    options.push({ name, source: 'local', current: name === current });
  }
  for (const name of remoteOnly) {
    options.push({ name, source: 'remote', current: false });
  }

  return { current, options };
}

/** 삭제 UI용 — 로컬·리모트 보유 여부 포함 브랜치 목록 */
export function listBranchesForDelete(runGit) {
  runGit(['fetch', '--prune'], { allowFail: true, silent: true });

  const current = getCurrentBranch(runGit);
  const targetBranch = getDefaultTargetBranch(runGit);

  const local = runGit(['branch', '--format=%(refname:short)'], { silent: true }).out
    .split(/\r?\n/)
    .filter(Boolean);

  const remote = runGit(['branch', '-r', '--format=%(refname:short)'], { silent: true }).out
    .split(/\r?\n/)
    .filter((b) => b.startsWith('origin/') && !b.endsWith('/HEAD'))
    .map((b) => b.replace(/^origin\//, ''))
    .filter(Boolean);

  const names = [...new Set([...local, ...remote])].sort((a, b) => a.localeCompare(b));

  return names.map((name) => ({
    name,
    local: local.includes(name),
    remote: remote.includes(name),
    current: name === current,
    protected: name === targetBranch,
  }));
}

const BRANCH_NAME_RE = /^[A-Za-z0-9._/-]+$/;

/** @param {string} name */
export function validateBranchName(name) {
  const trimmed = name.trim();
  if (!trimmed) return '브랜치 이름을 입력하세요.';
  if (trimmed.includes(' ')) return '브랜치 이름에 공백을 넣을 수 없습니다.';
  if (!BRANCH_NAME_RE.test(trimmed)) return '브랜치 이름은 영문·숫자·/-._ 만 사용할 수 있습니다.';
  if (trimmed.endsWith('/') || trimmed.startsWith('/')) return '브랜치 이름 형식이 올바르지 않습니다.';
  return null;
}

/** @param {ReturnType<createRunGit>} runGit */
export function hasUncommittedChanges(runGit) {
  const unstaged = runGit(['diff', '--quiet'], { allowFail: true, silent: true }).code !== 0;
  const staged = runGit(['diff', '--cached', '--quiet'], { allowFail: true, silent: true }).code !== 0;
  const untracked = runGit(['ls-files', '--others', '--exclude-standard'], { silent: true }).out;
  return unstaged || staged || Boolean(untracked);
}

/**
 * @param {ReturnType<createRunGit>} runGit
 * @param {string[]} switchArgs git switch 인자 (예: ['main'] 또는 ['-c', 'feature/foo'])
 * @returns {{ switched: boolean, stashed: boolean }}
 */
function switchWithDirtyWorktree(runGit, switchArgs) {
  if (!hasUncommittedChanges(runGit)) {
    runGit(['switch', ...switchArgs]);
    return { switched: true, stashed: false };
  }

  // 변경사항을 새 브랜치에 합쳐 전환
  const merged = runGit(['switch', ...switchArgs, '-m'], { allowFail: true, silent: true });
  if (merged.code === 0) {
    return { switched: true, stashed: false };
  }

  console.log('미커밋 변경이 있어 stash 후 브랜치를 전환합니다...');
  runGit(['stash', 'push', '-m', 'bat-kit/git: branch switch']);
  runGit(['switch', ...switchArgs]);
  return { switched: true, stashed: true };
}

/** stash 복원 (브랜치 전환·pull 이후) */
export function popBranchSwitchStash(runGit) {
  const result = runGit(['stash', 'pop'], { allowFail: true, silent: true });
  if (result.code !== 0) {
    throw new Error(
      'stash 복원 실패(충돌 가능) — 충돌을 해결한 뒤 `git stash pop` 또는 `git stash apply` 하세요.',
    );
  }
}

/**
 * @param {ReturnType<createRunGit>} runGit
 * @param {{ name: string, source: 'local' | 'remote' | 'new', base?: string }} target
 * @returns {{ branch: string, stashed: boolean }}
 */
export function switchToBranchSafe(runGit, target) {
  const current = getCurrentBranch(runGit);

  if (target.source === 'local') {
    if (target.name === current) return { branch: current, stashed: false };
    const { stashed } = switchWithDirtyWorktree(runGit, [target.name]);
    return { branch: target.name, stashed };
  }

  if (target.source === 'remote') {
    if (target.name === current) return { branch: current, stashed: false };
    const { stashed } = switchWithDirtyWorktree(runGit, ['--track', `origin/${target.name}`]);
    return { branch: target.name, stashed };
  }

  // new branch — 현재 HEAD 에서 분기하면 변경사항이 그대로 따라감
  const base = target.base || getDefaultTargetBranch(runGit);
  if (base === current) {
    runGit(['switch', '-c', target.name]);
    return { branch: target.name, stashed: false };
  }

  const { stashed } = switchWithDirtyWorktree(runGit, ['-c', target.name, base]);
  return { branch: target.name, stashed };
}

/**
 * @param {ReturnType<createRunGit>} runGit
 * @param {{ name: string, source: 'local' | 'remote' | 'new', base?: string }} target
 */
export function switchToBranch(runGit, target) {
  return switchToBranchSafe(runGit, target).branch;
}
