/**
 * @file 페이지 레이어 기본 구조 생성
 * @description 비어 있는 pages 하위 폴더에 features/mod/hooks + 진입 TSX 생성
 * @see .cursor/rules/test_meal-hooks-placement.mdc — hooks/ 배치 규칙
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PAGES_ROOT = path.resolve(__dirname, '../pages');

function toPascalCase(str: string) {
  return str
    .split(/[-_]/)
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join('');
}

function ensureDir(dirPath: string) {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
    console.log(`Created folder: ${dirPath}`);
  }
}

function isEmptyDirectory(dirPath: string) {
  const items = fs.readdirSync(dirPath);
  return items.length === 0;
}

function createComponentFile(filePath: string, componentName: string) {
  const content = `const ${componentName} = () => {
  return <></>;
};

export default ${componentName};
`;

  fs.writeFileSync(filePath, content, 'utf-8');
  console.log(`Created component: ${filePath}`);
}

function createPageLayer(pageDir: string) {
  // ⭐ 비어있지 않으면 절대 건드리지 않음
  if (!isEmptyDirectory(pageDir)) {
    console.log(`Skipped (not empty): ${pageDir}`);
    return;
  }

  const folderName = path.basename(pageDir);
  const componentName = toPascalCase(folderName);

  ensureDir(path.join(pageDir, 'features'));
  ensureDir(path.join(pageDir, 'mod'));
  ensureDir(path.join(pageDir, 'hooks'));

  const componentFile = path.join(pageDir, `${componentName}.tsx`);

  createComponentFile(componentFile, componentName);
}

function traverseDirectories(rootPath: string) {
  const items = fs.readdirSync(rootPath, {
    withFileTypes: true,
  });

  items.forEach((item) => {
    if (!item.isDirectory()) return;

    // ⭐ 생성용 내부 폴더는 무조건 제외
    if (['features', 'mod', 'hooks'].includes(item.name)) return;

    const fullPath = path.join(rootPath, item.name);

    createPageLayer(fullPath);

    traverseDirectories(fullPath);
  });
}
traverseDirectories(PAGES_ROOT);

console.log('Page layer generation complete!');
