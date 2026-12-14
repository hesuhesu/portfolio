import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

import {
  detectBackendDir,
  detectFrontendDir,
  KIT_DIR_NAME,
} from './configLoader.js';
import { detectProjectStructure } from './projectStructureDetector.js';
import type { DetectedProjectStructure } from './projectStructureDetector.js';

const __filename = fileURLToPath(import.meta.url);
const TEMPLATE_DIR = path.resolve(path.dirname(__filename), '../templates');

function copyTemplate(
  templateName: string,
  targetPath: string,
  force: boolean,
) {
  const sourcePath = path.join(TEMPLATE_DIR, templateName);
  if (!fs.existsSync(sourcePath)) {
    throw new Error(`템플릿 없음: ${sourcePath}`);
  }

  if (fs.existsSync(targetPath) && !force) {
    console.log(`⏭️  건너뜀 (이미 존재): ${targetPath}`);
    return;
  }

  fs.mkdirSync(path.dirname(targetPath), { recursive: true });
  fs.copyFileSync(sourcePath, targetPath);
  console.log(`✅ 생성: ${targetPath}`);
}

function buildConfig(
  projectRoot: string,
  projectName: string,
  frontendDir: string,
  backendDir: string | null,
) {
  const providers: Array<Record<string, unknown>> = [
    { id: 'api', enabled: true },
    { id: 'erd', enabled: true },
    { id: 'table', enabled: true },
    {
      id: 'tech',
      enabled: true,
      options: {
        sources: [
          '{frontendDir}/src/CODEBASE-GUIDE.md',
          '{frontendDir}/src/scripts/generate-api-layer-manual.md',
          '{frontendDir}/src/scripts/README.md',
          '.github/copilot-instructions.md',
          '.cursor/rules/*.mdc',
        ],
      },
    },
    { id: 'error', enabled: true },
    { id: 'screen', enabled: true },
    { id: 'stack', enabled: true },
    { id: 'api-diff', enabled: true },
    { id: 'portal', enabled: true },
  ];

  if (!backendDir) {
    return {
      projectName,
      outDir: '산출물',
      providers: providers.filter((item) =>
        ['api', 'tech', 'screen', 'stack', 'api-diff', 'portal'].includes(
          String(item.id),
        ),
      ),
    };
  }

  const detected = detectProjectStructure(projectRoot, {
    frontendDir,
    backendDir,
  });

  return {
    projectName,
    outDir: '산출물',
    providers,
    _detectedPreview: {
      mapperDir: detected.mapperDir,
      modelDir: detected.modelDir,
      errorEnumPath: detected.errorEnumPath,
      warKitDir: detected.warKitDir,
    },
  };
}

export async function runInit(projectRoot: string, force = false) {
  const resolvedRoot = path.resolve(projectRoot);
  const kitDir = path.join(resolvedRoot, KIT_DIR_NAME);
  const frontendDir = detectFrontendDir(resolvedRoot);
  const backendDir = detectBackendDir(resolvedRoot);

  if (!fs.existsSync(path.join(kitDir, 'package', 'package.json'))) {
    throw new Error(
      `${KIT_DIR_NAME}/package 가 없습니다. bat-kit 폴더 전체를 프로젝트에 복사했는지 확인하세요.`,
    );
  }

  if (!frontendDir) {
    throw new Error(
      'frontend 디렉터리를 찾지 못했습니다. package.json(vite 또는 docs 스크립트)이 있는 폴더를 확인하세요.',
    );
  }

  const projectName = path.basename(resolvedRoot);
  const config = buildConfig(
    resolvedRoot,
    projectName,
    frontendDir,
    backendDir,
  );

  fs.mkdirSync(kitDir, { recursive: true });

  const configPath = path.join(kitDir, 'doc-generation.config.json');
  const { _detectedPreview, ...configToWrite } = config as Record<string, unknown> & {
    _detectedPreview?: DetectedProjectStructure;
  };

  if (fs.existsSync(configPath) && !force) {
    console.log(`⏭️  건너뜀 (이미 존재): ${configPath}`);
  } else {
    fs.writeFileSync(
      configPath,
      `${JSON.stringify(configToWrite, null, 2)}\n`,
      'utf-8',
    );
    console.log(`✅ 생성: ${configPath}`);
  }

  copyTemplate('docs.bat', path.join(kitDir, 'docs.bat'), force);
  copyTemplate(
    'doc-config-resolve.mjs',
    path.join(kitDir, 'doc-config-resolve.mjs'),
    force,
  );
  copyTemplate(
    'generate-docs-manual.md',
    path.join(kitDir, 'generate-docs-manual.md'),
    force,
  );
  copyTemplate(
    'doc-generation.config.example.json',
    path.join(kitDir, 'doc-generation.config.example.json'),
    force,
  );
  copyTemplate('README.md', path.join(kitDir, 'README.md'), force);
  copyTemplate('package.json', path.join(kitDir, 'package.json'), force);

  const legacyKitBat = path.join(kitDir, 'generate-docs.bat');
  if (fs.existsSync(legacyKitBat)) {
    fs.unlinkSync(legacyKitBat);
    console.log(`🗑️  제거 (구 파일): ${legacyKitBat}`);
  }

  const rootShim = path.join(resolvedRoot, 'docs.bat');
  const rootShimContent =
    '@echo off\r\ncall "%~dp0bat-kit\\docs.bat" %*\r\n';
  if (!fs.existsSync(rootShim) || force) {
    fs.writeFileSync(rootShim, rootShimContent, 'utf-8');
    console.log(`✅ 생성: ${rootShim}`);
  }

  const legacyRootShim = path.join(resolvedRoot, 'generate-docs.bat');
  if (fs.existsSync(legacyRootShim)) {
    fs.unlinkSync(legacyRootShim);
    console.log(`🗑️  제거 (구 shim): ${legacyRootShim}`);
  }

  console.log('');
  console.log('========================================');
  console.log('초기화 완료');
  console.log(` - kit: ${KIT_DIR_NAME}/`);
  console.log(` - frontendDir: ${frontendDir}`);
  console.log(` - backendDir: ${backendDir ?? '(없음)'}`);
  const preview = (config as { _detectedPreview?: DetectedProjectStructure })
    ._detectedPreview;
  if (preview) {
    console.log('자동 탐지 경로:');
    console.log(` - mapperDir: ${preview.mapperDir ?? '(없음)'}`);
    console.log(` - modelDir: ${preview.modelDir ?? '(없음)'}`);
    console.log(` - errorEnum: ${preview.errorEnumPath ?? '(없음)'}`);
    console.log(` - warKitDir: ${preview.warKitDir ?? '(없음)'}`);
  }
  console.log('frontendDir/backendDir 및 provider 경로는 실행 시 자동 탐지됩니다.');
  console.log('OpenAPI URL 은 doc-generation.config.json 의 specUrl 에 설정합니다.');
  console.log('프론트엔드 package.json 은 수정하지 않습니다.');
  console.log('다음 단계:');
  console.log(` 1. cd ${KIT_DIR_NAME}/package && npm install && npm run build`);
  console.log(` 2. ${KIT_DIR_NAME}\\docs.bat 또는 cd ${KIT_DIR_NAME} && npm run docs`);
  console.log('========================================');
}
