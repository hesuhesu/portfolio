import fs from 'fs/promises';
import { globSync } from 'glob';
import path from 'path';
import prettier from 'prettier';
// import { Project, SyntaxKind } from 'ts-morph';
import { Project } from 'ts-morph';
import { fileURLToPath } from 'url';

// ESM에서 __dirname 대체
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PROJECT_ROOT = path.resolve(__dirname, '..', '..');

async function main() {
  console.time('organize-prettier');
  console.log("🚀 'organize imports + prettier' 시작.. 잠시만 기다려 주세요.");
  const files = globSync(`${PROJECT_ROOT}/src/**/*.{ts,tsx,js,jsx}`, {
    ignore: [
      `${PROJECT_ROOT}/node_modules/**`,
      `${PROJECT_ROOT}/public/**`,
      `${PROJECT_ROOT}/dist/**`,
      `${PROJECT_ROOT}/src/test/**`,
      `${PROJECT_ROOT}/src/backup/**`,
      `${PROJECT_ROOT}/**/*.d.ts`,
      `${PROJECT_ROOT}/package-lock.json`,
    ],
  });

  const project = new Project({
    tsConfigFilePath: path.resolve(PROJECT_ROOT, 'tsconfig.json'),
  });

  files.forEach((file) => project.addSourceFileAtPath(file));

  const prettierConfig = (await prettier.resolveConfig(PROJECT_ROOT)) || {};

  await Promise.all(
    project.getSourceFiles().map(async (sourceFile) => {
      // side-effect import 처리
      const sideEffectImports = sourceFile
        .getImportDeclarations()
        .filter(
          (imp) =>
            !imp.getDefaultImport() && imp.getNamedImports().length === 0,
        )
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

      const code = sourceFile.getFullText();
      const formatted = await prettier.format(code, {
        ...prettierConfig,
        singleQuote: true,
        jsxSingleQuote: true,
        filepath: sourceFile.getFilePath(),
      });

      await fs.writeFile(sourceFile.getFilePath(), formatted, 'utf8');
    }),
  );

  console.timeEnd('organize-prettier');
  console.log('✅ organize imports + prettier (css 보호 포함) 완료!');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
