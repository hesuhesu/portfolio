/**
 * @file gitlab-mr.mjs
 * @description GitLab MR 생성 (glab → API → 브라우저 폴백)
 */
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

import {
  buildNewMrUrl,
  getTokenForHost,
  hasGlabHostConfig,
  openInBrowser,
  resolveGitLabRemote,
} from './gitlab-remote.mjs';

const KIT_DIR = path.dirname(fileURLToPath(import.meta.url));

function runGlab(args, projectRoot, hostname) {
  const result = spawnSync('glab', args, {
    cwd: projectRoot,
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'pipe'],
    env: {
      ...process.env,
      GITLAB_HOST: hostname,
      GL_HOST: hostname,
    },
  });

  const stdout = result.stdout?.trim() ?? '';
  const stderr = result.stderr?.trim() ?? '';

  if (result.status !== 0) {
    const err = new Error(stderr || stdout || `glab ${args.join(' ')} (exit ${result.status})`);
    throw err;
  }

  return stdout;
}

/**
 * @param {string} projectRoot
 * @param {string} sourceBranch
 * @param {string} hostname
 */
export function findOpenMr(projectRoot, sourceBranch, hostname) {
  const result = spawnSync(
    'glab',
    ['mr', 'list', '--source-branch', sourceBranch, '-F', 'json', '--per-page', '5'],
    {
      cwd: projectRoot,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'pipe'],
      env: {
        ...process.env,
        GITLAB_HOST: hostname,
        GL_HOST: hostname,
      },
    },
  );

  if (result.status !== 0) return null;

  try {
    const list = JSON.parse(result.stdout || '[]');
    const open = list.find((mr) => mr.state === 'opened' || mr.state === 'locked');
    return open ?? null;
  } catch {
    return null;
  }
}

/**
 * @param {string} projectRoot
 */
export function checkGlabAvailable() {
  const result = spawnSync('glab', ['--version'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
  return result.status === 0;
}

/**
 * @param {{
 *   host: string,
 *   projectPath: string,
 *   title: string,
 *   description: string,
 *   sourceBranch: string,
 *   targetBranch: string,
 *   token: string,
 * }} options
 */
async function createMrViaApi(options) {
  const { host, projectPath, title, description, sourceBranch, targetBranch, token } = options;
  const encoded = encodeURIComponent(projectPath);
  const url = `https://${host}/api/v4/projects/${encoded}/merge_requests`;

  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'PRIVATE-TOKEN': token,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      title,
      description,
      source_branch: sourceBranch,
      target_branch: targetBranch,
    }),
  });

  const body = await response.json().catch(() => ({}));
  if (!response.ok) {
    const msg = body?.message || body?.error || response.statusText;
    throw new Error(`GitLab API MR 생성 실패 (${response.status}): ${msg}`);
  }

  return {
    created: true,
    url: body.web_url,
    iid: body.iid,
    message: 'MR 생성 완료 (API)',
  };
}

function saveMrDraft(description) {
  const dir = path.join(KIT_DIR, '.tmp');
  fs.mkdirSync(dir, { recursive: true });
  const file = path.join(dir, 'mr-description.md');
  fs.writeFileSync(file, description, 'utf8');
  return file;
}

function buildSetupGuide(hostname) {
  return [
    `자체 GitLab 호스트(${hostname})에 glab 인증이 필요합니다.`,
    '',
    `  glab auth login --hostname ${hostname}`,
    '',
    '또는 환경 변수로 토큰을 설정하세요:',
    '  set GITLAB_TOKEN=glpat-xxxxxxxx',
    '',
    '토큰 권한: api, read_repository, write_repository',
  ].join('\n');
}

/** glab/API 실패 시 브라우저 MR 작성 페이지 안내 */
function fallbackToBrowser({ remote, title, description, sourceBranch, targetBranch, reason }) {
  const mrUrl = buildNewMrUrl({
    webBase: remote.webBase,
    projectPath: remote.projectPath,
    sourceBranch,
    targetBranch,
    title,
  });
  const draftFile = saveMrDraft(description);

  console.log('\n----------------------------------------');
  console.log(' MR 자동 생성 실패 — 브라우저 폴백');
  console.log('----------------------------------------');
  if (reason) console.log(reason);
  console.log(`\n${buildSetupGuide(remote.host)}`);
  console.log('\nMR 작성 페이지 (브라우저에서 열기):');
  console.log(mrUrl);
  console.log(`\nMR 본문 초안 저장: ${draftFile}`);
  console.log('브라우저에서 MR 생성 후 위 파일 내용을 본문에 붙여넣으세요.');

  openInBrowser(mrUrl);

  return {
    created: false,
    fallback: true,
    url: mrUrl,
    draftFile,
    message: 'MR 브라우저 폴백 — 본문 초안 파일을 참고하세요',
  };
}

/**
 * @param {{
 *   projectRoot: string,
 *   title: string,
 *   description: string,
 *   sourceBranch: string,
 *   targetBranch: string,
 *   dryRun?: boolean,
 *   runGit: Function,
 * }} options
 */
export async function createMergeRequest(options) {
  const { projectRoot, title, description, sourceBranch, targetBranch, dryRun = false, runGit } =
    options;

  const remote = resolveGitLabRemote(runGit);
  if (!remote) {
    throw new Error('origin remote 에서 GitLab 호스트를 파싱할 수 없습니다.');
  }

  if (dryRun) {
    return {
      created: false,
      dryRun: true,
      message: 'DryRun — MR 생성 생략',
    };
  }

  const existing = findOpenMr(projectRoot, sourceBranch, remote.host);
  if (existing) {
    return {
      created: false,
      url: existing.web_url,
      iid: existing.iid,
      message: `이미 열린 MR이 있습니다: !${existing.iid}`,
    };
  }

  const token = getTokenForHost(remote.host);

  if (checkGlabAvailable() && (token || hasGlabHostConfig(remote.host))) {
    try {
      const out = runGlab(
        [
          'mr',
          'create',
          '--title',
          title,
          '--description',
          description,
          '--source-branch',
          sourceBranch,
          '--target-branch',
          targetBranch,
          '--yes',
        ],
        projectRoot,
        remote.host,
      );

      const urlMatch = out.match(/https?:\/\/\S+/);
      return {
        created: true,
        url: urlMatch?.[0] ?? out,
        message: 'MR 생성 완료 (glab)',
      };
    } catch (err) {
      if (!token) {
        return fallbackToBrowser({
          remote,
          title,
          description,
          sourceBranch,
          targetBranch,
          reason: err.message,
        });
      }
    }
  }

  if (token) {
    try {
      return await createMrViaApi({
        host: remote.host,
        projectPath: remote.projectPath,
        title,
        description,
        sourceBranch,
        targetBranch,
        token,
      });
    } catch (err) {
      return fallbackToBrowser({
        remote,
        title,
        description,
        sourceBranch,
        targetBranch,
        reason: err.message,
      });
    }
  }

  return fallbackToBrowser({
    remote,
    title,
    description,
    sourceBranch,
    targetBranch,
    reason: 'glab 인증 또는 GITLAB_TOKEN 이 없습니다.',
  });
}
