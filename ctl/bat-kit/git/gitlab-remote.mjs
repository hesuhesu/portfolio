/**
 * @file gitlab-remote.mjs
 * @description origin remote → GitLab 호스트·프로젝트 경로 파싱
 */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

/**
 * @param {string} remoteUrl
 * @returns {{ host: string, projectPath: string, webBase: string } | null}
 */
export function parseGitLabRemoteUrl(remoteUrl) {
  const url = remoteUrl.trim();

  let match = url.match(/^https?:\/\/([^/]+)\/(.+?)(?:\.git)?\/?$/i);
  if (match) {
    const host = match[1];
    const projectPath = match[2].replace(/\.git$/, '');
    return { host, projectPath, webBase: `https://${host}` };
  }

  match = url.match(/^git@([^:]+):(.+?)(?:\.git)?$/);
  if (match) {
    const host = match[1];
    const projectPath = match[2].replace(/\.git$/, '');
    return { host, projectPath, webBase: `https://${host}` };
  }

  match = url.match(/^ssh:\/\/(?:[^@]+@)?([^/]+)\/(.+?)(?:\.git)?\/?$/i);
  if (match) {
    const host = match[1];
    const projectPath = match[2].replace(/\.git$/, '');
    return { host, projectPath, webBase: `https://${host}` };
  }

  return null;
}

/** @param {Function} runGit */
export function resolveGitLabRemote(runGit) {
  const remoteUrl = runGit(['remote', 'get-url', 'origin'], { allowFail: true, silent: true }).out;
  if (!remoteUrl) return null;
  return parseGitLabRemoteUrl(remoteUrl);
}

/** glab 설정 파일 경로 */
export function getGlabConfigPath() {
  if (process.platform === 'win32' && process.env.APPDATA) {
    return path.join(process.env.APPDATA, 'glab-cli', 'config.yml');
  }
  return path.join(os.homedir(), '.config', 'glab-cli', 'config.yml');
}

/**
 * @param {string} hostname
 * @returns {string | null}
 */
export function getTokenForHost(hostname) {
  for (const key of ['GITLAB_TOKEN', 'GLAB_TOKEN', 'GITLAB_PRIVATE_TOKEN']) {
    const value = process.env[key]?.trim();
    if (value) return value;
  }

  const configPath = getGlabConfigPath();
  if (!fs.existsSync(configPath)) return null;

  const content = fs.readFileSync(configPath, 'utf8');
  const escaped = hostname.replace(/\./g, '\\.');
  const sectionRe = new RegExp(`^${escaped}:\\s*\\n([\\s\\S]*?)(?=^\\S|$)`, 'm');
  const section = content.match(sectionRe);
  if (!section) return null;

  const tokenMatch = section[1].match(/^\s*token:\s*(\S+)/m);
  return tokenMatch?.[1] ?? null;
}

/**
 * @param {string} hostname
 */
export function hasGlabHostConfig(hostname) {
  if (getTokenForHost(hostname)) return true;
  const configPath = getGlabConfigPath();
  if (!fs.existsSync(configPath)) return false;
  const content = fs.readFileSync(configPath, 'utf8');
  return new RegExp(`^${hostname.replace(/\./g, '\\.')}:`, 'm').test(content);
}

/**
 * @param {{
 *   webBase: string,
 *   projectPath: string,
 *   sourceBranch: string,
 *   targetBranch: string,
 *   title?: string,
 * }} params
 */
export function buildNewMrUrl({ webBase, projectPath, sourceBranch, targetBranch, title }) {
  const base = `${webBase}/${projectPath}/-/merge_requests/new`;
  const params = new URLSearchParams();
  params.set('merge_request[source_branch]', sourceBranch);
  params.set('merge_request[target_branch]', targetBranch);
  if (title) {
    params.set('merge_request[title]', title);
  }
  return `${base}?${params.toString()}`;
}

/**
 * @param {string} url
 */
export function openInBrowser(url) {
  import('node:child_process').then(({ spawn }) => {
    if (process.platform === 'win32') {
      spawn('cmd', ['/c', 'start', '', url], { detached: true, stdio: 'ignore' }).unref();
      return;
    }
    if (process.platform === 'darwin') {
      spawn('open', [url], { detached: true, stdio: 'ignore' }).unref();
      return;
    }
    spawn('xdg-open', [url], { detached: true, stdio: 'ignore' }).unref();
  });
}
