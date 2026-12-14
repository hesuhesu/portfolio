// backup-script.ts
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ✅ src 폴더
const SRC_DIR = path.resolve(__dirname, '..');

// ✅ src/backup
const BACKUP_DIR = path.join(SRC_DIR, 'backup');

// 제외 폴더
const EXCLUDES = ['backup'];

// ⭐ 선택 백업 리스트 (빈 배열이면 전부 백업)
const INCLUDE_LIST: string[] = [];
// 예: ['apis', 'components']

function ensureDir(dirPath: string) {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
}

// ⭐ 루트에서만 필터 적용
function shouldIncludeRoot(item: string) {
  if (EXCLUDES.includes(item)) return false;

  // 리스트 비어있으면 전체 허용
  if (INCLUDE_LIST.length === 0) return true;

  // 리스트에 포함된 것만 허용
  return INCLUDE_LIST.includes(item);
}

function copyRecursive(srcDir: string, destDir: string, isRoot = false) {
  const items = fs.readdirSync(srcDir);

  items.forEach((item) => {
    // ⭐ 루트에서만 필터링
    if (isRoot && !shouldIncludeRoot(item)) return;

    if (EXCLUDES.includes(item)) return;

    const srcPath = path.join(srcDir, item);
    const destPath = path.join(destDir, item);

    const stat = fs.statSync(srcPath);

    if (stat.isDirectory()) {
      ensureDir(destPath);
      copyRecursive(srcPath, destPath, false);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  });
}

function runBackup() {
  if (fs.existsSync(BACKUP_DIR)) {
    fs.rmSync(BACKUP_DIR, { recursive: true, force: true });
  }

  ensureDir(BACKUP_DIR);

  // ⭐ 루트 true로 시작
  copyRecursive(SRC_DIR, BACKUP_DIR, true);

  console.log(
    INCLUDE_LIST.length
      ? `Selective Backup complete! (${INCLUDE_LIST.join(', ')})`
      : 'Full Backup complete! (src → src/backup)',
  );
}

runBackup();
