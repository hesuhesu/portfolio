import fs from 'fs';
import path from 'path';
import readline from 'readline';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// 삭제 금지 폴더
const PROTECTED_FOLDERS = ['scripts'];

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

// 재귀적으로 입력 받는 함수
function askFolder() {
  rl.question('삭제할 폴더 이름을 입력하세요 (예: backup): ', (folderName) => {
    if (PROTECTED_FOLDERS.includes(folderName)) {
      console.log('삭제할 수 없습니다: 보호된 폴더입니다. 다시 입력해주세요.');
      askFolder(); // 다시 입력받기
      return;
    }

    const targetDir = path.resolve(__dirname, '../', folderName);

    if (!fs.existsSync(targetDir)) {
      console.log(`폴더 존재하지 않음: ${targetDir}. 다시 입력해주세요.`);
      askFolder(); // 다시 입력받기
      return;
    }

    // 폴더와 내부 파일 모두 삭제
    fs.rmSync(targetDir, { recursive: true, force: true });
    console.log(`${folderName} 폴더 및 내부 모든 파일 삭제 완료.`);
    rl.close();
  });
}

// 실행
askFolder();
