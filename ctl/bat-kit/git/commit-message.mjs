/**
 * @file commit-message.mjs
 * @description git diff 기반 커밋 메시지 생성
 */
import path from 'node:path';

function truncate(text, max = 12000) {
  if (text.length <= max) return text;
  return `${text.slice(0, max)}\n\n... (diff truncated)`;
}

/** 변경 경로에서 영역 힌트 */
export function detectAreaHints(files) {
  const hints = [];

  const inDocGen = files.filter((f) => f.startsWith('bat-kit/'));
  if (inDocGen.length) {
    if (inDocGen.some((f) => /erd/i.test(f))) hints.push('bat-kit ERD');
    else if (inDocGen.some((f) => /specLoader|specUrl|project\.config/.test(f))) {
      hints.push('bat-kit OpenAPI specUrl');
    } else if (inDocGen.some((f) => /init\.ts|package\.json|docs\.bat|kit\.bat/.test(f))) {
      hints.push('bat-kit 문서 도구');
    } else hints.push('bat-kit');
  }

  const inFrontend = files.filter((f) => f.startsWith('kmac_frontend/'));
  if (inFrontend.length) {
    if (inFrontend.some((f) => /\/pages\/|\/features\//.test(f))) hints.push('kmac_frontend 화면');
    else if (inFrontend.some((f) => /\/hooks\//.test(f))) hints.push('kmac_frontend hooks');
    else hints.push('kmac_frontend');
  }

  const inBackend = files.filter((f) => f.startsWith('kmac_backend/'));
  if (inBackend.length) {
    if (inBackend.some((f) => /mapper|\.xml$/i.test(f))) hints.push('kmac_backend mapper');
    else if (inBackend.some((f) => /Controller|Service/.test(f))) hints.push('kmac_backend API');
    else hints.push('kmac_backend');
  }

  const toolingFiles = files.filter(
    (f) =>
      f.startsWith('bat-kit/') ||
      f === 'git.bat' ||
      f === 'docs.bat' ||
      f === 'kit.bat',
  );
  if (toolingFiles.length > 0 && toolingFiles.length >= files.length * 0.5) {
    if (toolingFiles.some((f) => f.startsWith('bat-kit/git/') || f === 'git.bat')) {
      hints.push('bat-kit git');
    } else if (toolingFiles.some((f) => /war\.bat|resolve-intellij/i.test(f))) {
      hints.push('bat-kit war');
    } else if (
      toolingFiles.some((f) => f.startsWith('bat-kit/') || f === 'docs.bat' || f === 'kit.bat')
    ) {
      hints.push('bat-kit docs');
    }
  }

  if (files.some((f) => f.startsWith('.cursor/') || f.includes('CODEBASE-GUIDE.md'))) {
    hints.push('프로젝트 가이드');
  }

  return [...new Set(hints)];
}

/** diff 내용에서 변경 주제 추출 (commit-message 규칙 정의 줄은 오탐 제외) */
function detectActionFromDiff(files, diffStat, diffPatch) {
  const sanitizedPatch = diffPatch
    .split(/\r?\n/)
    .filter((line) => !/^\+\s*\{ test:|^\+\s*msg:|commit-message\.mjs/.test(line))
    .join('\n');
  const text = `${files.join('\n')}\n${diffStat}\n${sanitizedPatch}`;

  const rules = [
    { test: /viewBox|zoom|scale\(|pan|svg|erdRenderer/i, msg: 'svg 및 zoom 로직 수정' },
    { test: /requestAnimationFrame|\bRAF\b/i, msg: 'RAF 스크롤 패턴 적용' },
    {
      test: /bat-kit/git\/|commit-message\.mjs|auto-push\.mjs/i,
      msg: '자동 커밋·push 스크립트 개선',
    },
    { test: /specUrl|specLoader|openApi|api-docs/i, msg: 'OpenAPI spec 로드 설정' },
    { test: /package-lock\.json|package\.json|"dependencies"/i, msg: '의존성 정리' },
    { test: /\.scss|\.css|className|bootstrap/i, msg: '스타일 수정' },
    { test: /test\(|describe\(|\.test\.|\.spec\./i, msg: '테스트 추가·수정' },
    { test: /fix|bug|오류|버그|hotfix/i, msg: '버그 수정' },
    { test: /refactor|리팩|cleanup|정리/i, msg: '코드 정리' },
    { test: /README|\.md|주석|@file|@description/i, msg: '문서·주석 보완' },
  ];

  for (const rule of rules) {
    if (rule.test.test(text)) return rule.msg;
  }

  const insertions = diffStat.match(/(\d+) insertion/);
  const deletions = diffStat.match(/(\d+) deletion/);
  const ins = insertions ? Number(insertions[1]) : 0;
  const del = deletions ? Number(deletions[1]) : 0;

  if (ins > 0 && del === 0) return '기능 추가';
  if (del > ins * 2 && ins + del > 20) return '불필요 코드 제거';
  if (files.length === 1) {
    const base = path.basename(files[0], path.extname(files[0]));
    return `${base} 수정`;
  }

  return '수정';
}

/** git diff 기반 커밋 메시지 */
export function buildCommitMessageFromDiff(files, diffStat, diffPatch) {
  // 도구 폴더만 변경된 경우 diff 내 규칙 문자열 오탐 방지
  if (
    files.every(
      (f) =>
        f.startsWith('bat-kit/git/') ||
        f === 'git.bat' ||
        (f.startsWith('bat-kit/') && /git[/\\]/.test(f)),
    )
  ) {
    return 'bat-kit git 스크립트 개선';
  }
  if (
    files.every(
      (f) =>
        f.startsWith('bat-kit/') &&
        (/war\.bat|resolve-intellij/i.test(f) || f.endsWith('war.bat')),
    )
  ) {
    return 'bat-kit WAR 빌드 스크립트 개선';
  }
  if (
    files.every(
      (f) =>
        f.startsWith('bat-kit/') ||
        f === 'docs.bat' ||
        f === 'kit.bat',
    )
  ) {
    return 'bat-kit 문서 생성 개선';
  }

  const areas = detectAreaHints(files);
  const action = detectActionFromDiff(files, diffStat, diffPatch);

  if (areas.length === 0) {
    const roots = [...new Set(files.map((f) => f.split(/[/\\]/)[0]))];
    return `${roots.join(', ')} ${action}`;
  }

  if (areas.length === 1) {
    return `${areas[0]} ${action}`;
  }

  return `${areas.slice(0, 2).join(', ')} ${action}`;
}

/**
 * @param {{ files: string[], runGit: Function }} ctx
 */
export function getChangeDiff({ files, runGit }) {
  const diffStat = runGit(['diff', '--stat'], { allowFail: true, silent: true }).out;
  const diffPatch = truncate(
    runGit(['diff'], { allowFail: true, silent: true }).out ||
      runGit(['diff', '--cached'], { allowFail: true, silent: true }).out,
  );
  return { diffStat, diffPatch };
}

/**
 * @param {{ files: string[], runGit: Function }} ctx
 */
export function generateCommitMessage({ files, runGit }) {
  const { diffStat, diffPatch } = getChangeDiff({ files, runGit });
  return buildCommitMessageFromDiff(files, diffStat, diffPatch);
}
