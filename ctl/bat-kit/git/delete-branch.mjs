#!/usr/bin/env node
/**
 * @file delete-branch.mjs
 * @description 브랜치 삭제 전용 진입점
 */
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { promptDeleteBranch } from './branch-delete.mjs';
import { createRunGit } from './git-utils.mjs';

const KIT_DIR = path.dirname(fileURLToPath(import.meta.url));
const PROJECT_ROOT = path.resolve(KIT_DIR, '..');
const runGit = createRunGit(PROJECT_ROOT);

async function main() {
  console.log('\n==> 브랜치 삭제');
  const root = runGit(['rev-parse', '--show-toplevel'], { silent: true }).out;
  console.log(`OK  repo: ${root}`);

  await promptDeleteBranch(runGit);
}

main().catch((err) => {
  console.error(`\n중단: ${err?.message ?? err}`);
  process.exit(1);
});
