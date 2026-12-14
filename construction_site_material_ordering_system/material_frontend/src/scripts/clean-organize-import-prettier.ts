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
  const files = globSync(`${PROJECT_ROOT}/src/**/*.{ts,tsx,js,jsx}`, {
    ignore: [`${PROJECT_ROOT}/node_modules/**`, `${PROJECT_ROOT}/backup/**`],
  });

  const project = new Project({
    tsConfigFilePath: path.resolve(PROJECT_ROOT, 'tsconfig.json'),
  });

  files.forEach((file) => project.addSourceFileAtPath(file));

  const prettierConfig = (await prettier.resolveConfig(PROJECT_ROOT)) || {};

  for (const sourceFile of project.getSourceFiles()) {
    // ✅ side-effect import 따로 보관
    const sideEffectImports = sourceFile
      .getImportDeclarations()
      .filter(
        (imp) => !imp.getDefaultImport() && imp.getNamedImports().length === 0,
      )
      .map((imp) => imp.getText());

    // 나중에 배포하기 전에 console 다 제거하는 로직
    // sourceFile
    //   .getDescendantsOfKind(SyntaxKind.CallExpression)
    //   .forEach((call) => {
    //     const propAccess = call
    //       .getExpression()
    //       .asKind(SyntaxKind.PropertyAccessExpression);

    //     if (!propAccess) return;

    //     if (propAccess.getExpression().getText() === 'console') {
    //       call.getFirstAncestorByKind(SyntaxKind.ExpressionStatement)?.remove();
    //     }
    //   });

    // 기존 import 정리
    sourceFile.organizeImports();

    // ✅ 날아간 side-effect import 복구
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
  }

  console.log('✅ organize imports + prettier (css 보호 포함) 완료!');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
