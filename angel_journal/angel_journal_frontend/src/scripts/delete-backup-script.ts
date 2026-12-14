import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// 삭제할 디렉토리 -> 현재 폴더 기준으로 지정
const backupDir = path.resolve(__dirname, '../backup');

// 실제 프로젝트 구조가 src/delete-backup-script.ts이면 위 경로를 './backup'로 조정

function deleteFilesInDir(dir: string) {
  if (!fs.existsSync(dir)) {
    console.log(`디렉토리 존재하지 않음: ${dir}`);
    return;
  }

  const files = fs.readdirSync(dir);
  files.forEach((file) => {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);

    if (stat.isFile()) {
      fs.unlinkSync(filePath);
      // console.log(`삭제됨: ${filePath}`);
    } else if (stat.isDirectory()) {
      // 재귀적으로 하위 디렉토리 삭제
      deleteFilesInDir(filePath);
      fs.rmdirSync(filePath);
      // console.log(`디렉토리 삭제됨: ${filePath}`);
    }
  });

  fs.rmdirSync(dir);
}

// 실행
deleteFilesInDir(backupDir);
console.log('src/backup 폴더 내 모든 파일 삭제 완료.');
