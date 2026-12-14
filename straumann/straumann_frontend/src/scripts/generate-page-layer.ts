// generate-page-layer.ts
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PAGES_ROOT = path.resolve(__dirname, '../test/pages');

const pageList: (string | Record<string, string[]>)[] = [
  'list',
  { contract_management: ['user', 'manager'] }, // main 제외
  { dashboard: ['main', 'stats'] }, // main 포함
];

function toPascalCase(str: string) {
  return str
    .split(/_|-/)
    .map((s) => s.charAt(0).toUpperCase() + s.slice(1))
    .join('');
}

function createComponentFile(filePath: string, componentName: string) {
  if (!fs.existsSync(filePath)) {
    const content = `const ${componentName} = () => {
  return (
    <></>
  );
};

export default ${componentName};
`;
    fs.writeFileSync(filePath, content, 'utf-8');
    console.log(`Created file: ${filePath}`);
  }
}

// 폴더 + 컴포넌트 생성
function createLeafComponent(name: string, parentDir?: string) {
  const folderName = name;
  const componentName = toPascalCase(name);
  const pageDir = parentDir
    ? path.join(parentDir, folderName)
    : path.join(PAGES_ROOT, folderName);

  if (!fs.existsSync(pageDir)) {
    fs.mkdirSync(pageDir, { recursive: true });
  }

  createMainSubFolders(pageDir);

  const componentFile = path.join(pageDir, `${componentName}.tsx`);

  if (!fs.existsSync(componentFile)) {
    const content = `const ${componentName} = () => {
  return <></>;
};

export default ${componentName};
`;
    fs.writeFileSync(componentFile, content, 'utf-8');
    console.log(`Created leaf: ${componentFile}`);
  }
}

function createMainSubFolders(pageDir: string) {
  const mainDir = path.join(pageDir, 'main');
  const featuresDir = path.join(mainDir, 'features');
  const modDir = path.join(mainDir, 'mod');

  [mainDir, featuresDir, modDir].forEach((dir) => {
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  });
}

// key-value 페이지 생성
function createPageWithChildren(pageObj: Record<string, string[]>) {
  for (const [parentName, children] of Object.entries(pageObj)) {
    const parentDir = path.join(PAGES_ROOT, parentName);

    // 부모 폴더는 생성하되, Main은 포함하지 않음
    if (!fs.existsSync(parentDir)) fs.mkdirSync(parentDir, { recursive: true });

    // 하위 컴포넌트 생성
    children.forEach((child) => {
      createLeafComponent(child, parentDir);
    });

    // 부모 컴포넌트 Routes 구성
    const parentFile = path.join(parentDir, `${toPascalCase(parentName)}.tsx`);
    if (!fs.existsSync(parentFile)) {
      const imports = children
        .map(
          (c) => `import ${toPascalCase(c)} from './${c}/${toPascalCase(c)}';`,
        )
        .join('\n');

      const routes = children
        .map((c) => {
          const compName = toPascalCase(c);
          const pathStr = c === 'main' ? '/' : `/${c}`;
          return `      <Route key={key} path={'${pathStr}'} element={<${compName} />} />`;
        })
        .join('\n');

      const parentContent = `import { Routes, Route, useLocation } from 'react-router-dom';
${imports}

const ${toPascalCase(parentName)} = () => {
  const { key } = useLocation();
  return (
    <Routes>
${routes}
    </Routes>
  );
};

export default ${toPascalCase(parentName)};
`;
      fs.writeFileSync(parentFile, parentContent, 'utf-8');
      console.log(`Created parent component: ${parentFile}`);
    }
  }
}

// pageList 순회
pageList.forEach((page) => {
  if (typeof page === 'string') {
    createLeafComponent(page);
  } else {
    createPageWithChildren(page);
  }
});

console.log('Page generation complete!');
