/**
 * @file 소스 정리 — 미사용 import 제거 + Prettier (import 순서 유지)
 * @description tinymce 등 side-effect·import 순서가 중요한 파일 보호
 * @usage npm run clean — 기본: 미사용 import 제거 + prettier
 * @usage 프롬프트 y — organize imports(순서 재정렬) + prettier (선택)
 */
import fs from 'fs/promises';
import { globSync } from 'node:fs';
import os from 'os';
import path from 'path';
import prettier from 'prettier';
import { stdin as input, stdout as output } from 'process';
import readline from 'readline/promises';
import {
  Project,
  SyntaxKind,
  Node,
  type Identifier,
  type ImportSpecifier,
  type SourceFile,
} from 'ts-morph';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PROJECT_ROOT = path.resolve(__dirname, '..', '..');
/** Prettier 동시 실행 수 — CPU 코어 수 기준(과도한 Promise.all 스래싱 방지) */
const PRETTIER_CONCURRENCY = Math.max(4, os.cpus().length);

const GLOB_IGNORE = [
  'node_modules/**',
  'public/**',
  'dist/**',
  'src/backup/**',
  'src/mocks/**',
  '**/*.d.ts',
  'src/common/components/editor/**',
];

async function askOrganizeOption() {
  const rl = readline.createInterface({ input, output });

  const answer = await rl.question(
    'organize imports(순서 재정렬)도 함께 실행할까요? (y/N, 기본: 미사용 import 제거 + prettier): ',
  );

  rl.close();

  return answer.trim().toLowerCase() === 'y';
}

/** side-effect only — import 'module' 형태 */
const isSideEffectImport = (importDecl: {
  getDefaultImport: () => unknown;
  getNamespaceImport: () => unknown;
  getNamedImports: () => unknown[];
}) =>
  !importDecl.getDefaultImport() &&
  !importDecl.getNamespaceImport() &&
  importDecl.getNamedImports().length === 0;

/** named import 의 로컬 binding Identifier — StringLiteral 등은 판별 불가 */
const getNamedImportBinding = (
  namedImport: ImportSpecifier,
): Identifier | undefined => {
  const alias = namedImport.getAliasNode();
  if (alias) return alias;

  const nameNode = namedImport.getNameNode();
  return Node.isIdentifier(nameNode) ? nameNode : undefined;
};

/** import 절 binding 선언부 — 사용처 집계에서 제외 */
const isImportBindingIdentifier = (identifier: Identifier): boolean => {
  const parent = identifier.getParent();
  return (
    Node.isImportSpecifier(parent) ||
    Node.isImportClause(parent) ||
    Node.isNamespaceImport(parent)
  );
};

/**
 * 파일 본문에서 참조된 binding 이름 — findReferencesAsNodes 대신 1회 순회
 * (미사용 import는 동일 파일 내 참조만 보면 되므로 전역 LS 조회 불필요)
 */
const collectUsedBindingNames = (sourceFile: SourceFile): Set<string> => {
  const used = new Set<string>();

  for (const id of sourceFile.getDescendantsOfKind(SyntaxKind.Identifier)) {
    if (!isImportBindingIdentifier(id)) {
      used.add(id.getText());
    }
  }

  return used;
};

/** 제한 동시성 map — Prettier·디스크 I/O 병렬화 */
async function mapPool<T, R>(
  items: T[],
  concurrency: number,
  fn: (item: T, index: number) => Promise<R>,
): Promise<R[]> {
  if (items.length === 0) return [];

  const results = new Array<R>(items.length);
  let nextIndex = 0;

  const worker = async () => {
    while (nextIndex < items.length) {
      const index = nextIndex++;
      results[index] = await fn(items[index], index);
    }
  };

  await Promise.all(
    Array.from({ length: Math.min(concurrency, items.length) }, worker),
  );

  return results;
}

/**
 * import 선언 순서·위치 유지 — 미사용 binding 만 제거
 * @see src/common/components/editor — tinymce side-effect import 보호
 */
const removeUnusedImports = (sourceFile: SourceFile): boolean => {
  const before = sourceFile.getFullText();

  if (sourceFile.getImportDeclarations().length === 0) {
    return false;
  }

  const usedNames = collectUsedBindingNames(sourceFile);

  for (const importDecl of [...sourceFile.getImportDeclarations()]) {
    if (isSideEffectImport(importDecl)) {
      continue;
    }

    for (const namedImport of [...importDecl.getNamedImports()].reverse()) {
      const binding = getNamedImportBinding(namedImport);
      // StringLiteral export name 등 — 미사용 여부 판별 불가, 보존
      if (binding && !usedNames.has(binding.getText())) {
        namedImport.remove();
      }
    }

    const defaultImport = importDecl.getDefaultImport();
    if (
      defaultImport &&
      Node.isIdentifier(defaultImport) &&
      !usedNames.has(defaultImport.getText())
    ) {
      importDecl.removeDefaultImport();
    }

    const namespaceImport = importDecl.getNamespaceImport();
    if (namespaceImport && !usedNames.has(namespaceImport.getText())) {
      importDecl.removeNamespaceImport();
    }

    const hasBindings =
      importDecl.getDefaultImport() ||
      importDecl.getNamespaceImport() ||
      importDecl.getNamedImports().length > 0;

    if (!hasBindings) {
      importDecl.remove();
    }
  }

  return sourceFile.getFullText() !== before;
};

/** organize imports 시 side-effect import 가 사라지지 않도록 복원 */
const organizeImportsPreservingSideEffects = (
  sourceFile: SourceFile,
): boolean => {
  const before = sourceFile.getFullText();

  if (sourceFile.getImportDeclarations().length === 0) {
    return false;
  }

  const sideEffectImports = sourceFile
    .getImportDeclarations()
    .filter((imp) => isSideEffectImport(imp))
    .map((imp) => imp.getText());

  sourceFile.organizeImports();

  const existingImportsText = sourceFile
    .getImportDeclarations()
    .map((imp) => imp.getText());

  sideEffectImports.forEach((impText) => {
    if (!existingImportsText.includes(impText)) {
      sourceFile.insertStatements(0, impText);
    }
  });

  return sourceFile.getFullText() !== before;
};

async function main() {
  console.time('clean-prettier');

  const shouldOrganize = await askOrganizeOption();

  console.log(
    shouldOrganize
      ? '🚀 organize imports + prettier 시작.. 잠시만 기다려 주세요.'
      : '🧹 미사용 import 제거 + prettier 시작.. 잠시만 기다려 주세요.',
  );

  const files = globSync('src/**/*.{ts,tsx,js,jsx}', {
    cwd: PROJECT_ROOT,
    exclude: GLOB_IGNORE,
  }).map((rel) => path.resolve(PROJECT_ROOT, rel));

  const prettierConfig = (await prettier.resolveConfig(PROJECT_ROOT)) || {};

  // tsconfig 전체 include 로드·교차 파일 해석 생략 — 파일 단위 import 정리만 수행
  const project = new Project({
    tsConfigFilePath: path.resolve(PROJECT_ROOT, 'tsconfig.json'),
    skipAddingFilesFromTsConfig: true,
    skipFileDependencyResolution: true,
  });

  project.addSourceFilesAtPaths(files);

  type FormatJob = { filePath: string; content: string };

  const formatJobs: FormatJob[] = [];

  for (const sourceFile of project.getSourceFiles()) {
    const changed = shouldOrganize
      ? organizeImportsPreservingSideEffects(sourceFile)
      : removeUnusedImports(sourceFile);

    if (changed) {
      formatJobs.push({
        filePath: sourceFile.getFilePath(),
        content: sourceFile.getFullText(),
      });
    }
  }

  let formattedCount = 0;

  await mapPool(formatJobs, PRETTIER_CONCURRENCY, async (job) => {
    const formatted = await prettier.format(job.content, {
      ...prettierConfig,
      singleQuote: true,
      jsxSingleQuote: true,
      filepath: job.filePath,
    });

    await fs.writeFile(job.filePath, formatted, 'utf8');
  });

  formattedCount = formatJobs.length;

  console.timeEnd('clean-prettier');

  console.log(
    shouldOrganize
      ? `✅ organize imports + prettier 완료! (변경 ${formattedCount}/${files.length}건)`
      : `✅ 미사용 import 제거 + prettier 완료! (변경 ${formattedCount}/${files.length}건)`,
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
