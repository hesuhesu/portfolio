/**
 * @file prompt-commit.mjs
 * @description push 전 커밋 메시지 확인·편집 프롬프트
 */
import readline from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';

function printSummary({ files, message, branch, targetBranch, willCreateMr }) {
  console.log('\n========================================');
  if (branch) {
    const mrHint = willCreateMr ? ` → ${targetBranch} (push 후 MR 생성)` : '';
    console.log(` 브랜치: ${branch}${mrHint}`);
    console.log('----------------------------------------');
  }
  console.log(` 변경 파일 (${files.length})`);
  files.forEach((f) => console.log(`  • ${f}`));
  console.log('\n 제안 커밋 메시지:');
  for (const line of message.split(/\r?\n/)) {
    console.log(`  ${line}`);
  }
  console.log('========================================\n');
}

/** 여러 줄 커밋 메시지 입력 (첫 줄에서 Enter만 누르면 제안 메시지 유지) */
async function promptEditMessage(suggestedMessage) {
  const rl = readline.createInterface({ input, output });

  try {
    console.log('--- 커밋 메시지 편집 ---');
    console.log('새 메시지를 입력하세요.');
    console.log('  • 첫 줄에서 Enter만 누르면 → 제안 메시지 그대로 사용');
    console.log('  • 여러 줄 입력 후 빈 줄에서 Enter → 입력 종료\n');

    const lines = [];
    while (true) {
      const prefix = lines.length === 0 ? '> ' : '... ';
      const line = await rl.question(prefix);

      if (lines.length === 0 && line.trim() === '') {
        return suggestedMessage;
      }

      if (line.trim() === '' && lines.length > 0) {
        break;
      }

      lines.push(line);
    }

    const edited = lines.join('\n').trim();
    return edited || suggestedMessage;
  } finally {
    rl.close();
  }
}

/**
 * @param {{ files: string[], suggestedMessage: string }} options
 * @returns {Promise<{ message: string, files: string[] } | null>} null이면 취소
 */
export async function promptForCommit({
  files,
  suggestedMessage,
  branch,
  targetBranch,
  willCreateMr = false,
}) {
  let message = suggestedMessage;

  while (true) {
    printSummary({ files, message, branch, targetBranch, willCreateMr });

    const rl = readline.createInterface({ input, output });
    let answer;
    try {
      answer = (
        await rl.question('[Enter] 제안 메시지로 push  [e] 메시지 수정  [q] 취소: ')
      )
        .trim()
        .toLowerCase();
    } finally {
      rl.close();
    }

    if (answer === '' || answer === 'y' || answer === 'yes') {
      return { message, files };
    }

    if (answer === 'q' || answer === 'quit' || answer === 'n' || answer === 'no') {
      console.log('\n취소했습니다. commit/push 를 실행하지 않았습니다.');
      return null;
    }

    if (answer === 'e' || answer === 'edit') {
      message = await promptEditMessage(message);
      continue;
    }

    console.log('알 수 없는 입력입니다. Enter, e, q 중 하나를 선택해 주세요.\n');
  }
}
