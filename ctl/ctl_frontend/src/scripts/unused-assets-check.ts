import fs from 'fs/promises';
import { globSync } from 'glob';
import path from 'path';
import { fileURLToPath } from 'url';

type AssetHit = {
  assetPath: string;
  matchedInFile: string;
  matchedToken: string;
};

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PROJECT_ROOT = path.resolve(__dirname, '..', '..');

const SRC_ASSETS_DIR = path.resolve(PROJECT_ROOT, 'src/assets');
const PUBLIC_ASSETS_DIR = path.resolve(PROJECT_ROOT, 'public/assets');

const SEARCH_GLOBS = [
  // 앱 코드
  `${PROJECT_ROOT}/src/**/*.{ts,tsx,js,jsx}`,
  // 스타일에서 url(...)로 자산 참조 가능
  `${PROJECT_ROOT}/src/**/*.{css,scss}`,
  // Vite entry html
  `${PROJECT_ROOT}/index.html`,
];

const SEARCH_IGNORE = [
  `${PROJECT_ROOT}/node_modules/**`,
  `${PROJECT_ROOT}/dist/**`,
  `${PROJECT_ROOT}/src/backup/**`,
  `${PROJECT_ROOT}/src/__generated__/**`,
];

function toPosix(p: string) {
  return p.split(path.sep).join('/');
}

function trimLeadingSlash(p: string) {
  return p.startsWith('/') ? p.slice(1) : p;
}

function buildCandidateTokens(assetAbsPath: string) {
  const tokens: string[] = [];
  const relFromProject = toPosix(path.relative(PROJECT_ROOT, assetAbsPath));
  const baseName = path.basename(assetAbsPath);

  // 상대 경로(예: CSS의 ./woff2/...) 대응을 위해 suffix 토큰도 함께 생성
  const addSuffixTokens = (relPosix: string) => {
    const segs = relPosix.split('/').filter(Boolean);
    // basename은 어디서든 참조될 수 있어 일단 포함 (오탐 가능성은 있지만 실무에서 유용)
    tokens.push(baseName);
    for (const len of [2, 3, 4]) {
      if (segs.length >= len) {
        const suffix = segs.slice(-len).join('/');
        tokens.push(suffix);
        tokens.push(`./${suffix}`);
      }
    }
    // 가장 짧은 상대 참조 형태
    tokens.push(`./${baseName}`);
  };

  // public/assets → 보통 "/assets/xxx" 로 참조
  if (assetAbsPath.startsWith(PUBLIC_ASSETS_DIR + path.sep)) {
    const relFromPublic = toPosix(
      path.relative(path.resolve(PROJECT_ROOT, 'public'), assetAbsPath),
    );
    const relNoPublicPrefix = relFromProject.replace(/^public\//, '');

    tokens.push(`/${relFromPublic}`); // /assets/...
    tokens.push(`/${relNoPublicPrefix}`); // /assets/...
    tokens.push(relFromPublic); // assets/...
    tokens.push(relNoPublicPrefix); // assets/...
    addSuffixTokens(relFromPublic);
    return Array.from(new Set(tokens.filter(Boolean)));
  }

  // src/assets → import 또는 new URL("./...", import.meta.url) 형태
  if (assetAbsPath.startsWith(SRC_ASSETS_DIR + path.sep)) {
    const relFromSrc = toPosix(
      path.relative(path.resolve(PROJECT_ROOT, 'src'), assetAbsPath),
    );
    tokens.push(`/${trimLeadingSlash(relFromSrc)}`); // 가끔 절대경로처럼 쓰는 경우 대비
    tokens.push(relFromSrc); // assets/...
    tokens.push(relFromProject); // src/assets/... (드물지만 방어)
    addSuffixTokens(relFromSrc);
    return Array.from(new Set(tokens.filter(Boolean)));
  }

  // 그 외는 프로젝트 상대경로만
  tokens.push(relFromProject);
  addSuffixTokens(relFromProject);
  return Array.from(new Set(tokens.filter(Boolean)));
}

async function fileExists(p: string) {
  try {
    await fs.access(p);
    return true;
  } catch {
    return false;
  }
}

async function listAssetsUnder(dirAbs: string) {
  if (!(await fileExists(dirAbs))) return [];
  const pattern = toPosix(path.join(dirAbs, '**/*'));
  const files = globSync(pattern, { nodir: true });
  return files.map((p) => path.resolve(p));
}

async function loadSearchCorpus() {
  const files = Array.from(
    new Set(
      SEARCH_GLOBS.flatMap((g) =>
        globSync(toPosix(g), {
          nodir: true,
          ignore: SEARCH_IGNORE.map(toPosix),
        }),
      ),
    ),
  );

  const contents = await Promise.all(
    files.map(async (f) => ({
      file: path.resolve(f),
      text: await fs.readFile(f, 'utf8'),
    })),
  );

  return contents;
}

async function main() {
  const srcAssets = await listAssetsUnder(SRC_ASSETS_DIR);
  const publicAssets = await listAssetsUnder(PUBLIC_ASSETS_DIR);
  const allAssets = [...srcAssets, ...publicAssets];

  if (allAssets.length === 0) {
    console.log('ℹ️ 자산 폴더에 파일이 없습니다. (src/assets, public/assets)');
    return;
  }

  const corpus = await loadSearchCorpus();

  const unused: string[] = [];
  const hits: AssetHit[] = [];

  for (const assetAbs of allAssets) {
    const tokens = buildCandidateTokens(assetAbs);
    let found = false;

    for (const { file, text } of corpus) {
      for (const token of tokens) {
        if (token && text.includes(token)) {
          hits.push({
            assetPath: assetAbs,
            matchedInFile: file,
            matchedToken: token,
          });
          found = true;
          break;
        }
      }
      if (found) break;
    }

    if (!found) unused.push(assetAbs);
  }

  const unusedRel = unused
    .map((p) => toPosix(path.relative(PROJECT_ROOT, p)))
    .sort((a, b) => a.localeCompare(b));

  if (unusedRel.length === 0) {
    console.log(
      `✅ unused:check - 미참조 자산 없음 (총 ${allAssets.length}개 검사)`,
    );
    return;
  }

  console.log(
    `❌ unused:check - 미참조로 보이는 자산 ${unusedRel.length}개 발견 (총 ${allAssets.length}개 검사)\n`,
  );
  unusedRel.forEach((p) => console.log(`- ${p}`));

  console.log(
    '\nℹ️ 참고: 이 스크립트는 문자열 기반 탐지라 동적 경로/런타임 조합은 놓칠 수 있습니다.',
  );

  process.exitCode = 1;
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
