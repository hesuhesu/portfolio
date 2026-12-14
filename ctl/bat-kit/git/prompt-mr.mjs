/**
 * @file prompt-mr.mjs
 * @description MR 제목·본문 확인·편집 프롬프트
 */
import readline from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';

function printMrPreview({ title, description, sourceBranch, targetBranch }) {
  console.log('\n========================================');
  console.log(` MR: ${sourceBranch} → ${targetBranch}`);
  console.log('----------------------------------------');
  console.log(` 제목: ${title}`);
  console.log('----------------------------------------');
  console.log(' 본문 미리보기:');
  for (const line of description.split(/\r?\n/).slice(0, 24)) {
    console.log(`  ${line}`);
  }
  const totalLines = description.split(/\r?\n/).length;
  if (totalLines > 24) {
    console.log(`  ... (${totalLines - 24}줄 더 있음)`);
  }
  console.log('========================================\n');
}

async function promptEditLines(label, initialText) {
  const rl = readline.createInterface({ input, output });
  try {
    console.log(`\n--- ${label} 수정 ---`);
    console.log('  • 첫 줄 Enter = 유지, 여러 줄 입력 후 빈 줄 = 종료\n');
    const lines = [];
    while (true) {
      const prefix = lines.length === 0 ? '> ' : '... ';
      const line = await rl.question(prefix);
      if (lines.length === 0 && line.trim() === '') return initialText;
      if (line.trim() === '' && lines.length > 0) break;
      lines.push(line);
    }
    return lines.join('\n').trim() || initialText;
  } finally {
    rl.close();
  }
}

/**
 * @param {{ title: string, description: string, sourceBranch: string, targetBranch: string }} draft
 * @returns {Promise<{ title: string, description: string } | null>}
 */
export async function promptForMr(draft) {
  let { title, description, sourceBranch, targetBranch } = draft;

  while (true) {
    printMrPreview({ title, description, sourceBranch, targetBranch });

    const rl = readline.createInterface({ input, output });
    let answer;
    try {
      answer = (
        await rl.question('[Enter] MR 생성  [e] MR 내용 수정  [q] MR 건너뛰기: ')
      )
        .trim()
        .toLowerCase();
    } finally {
      rl.close();
    }

    if (answer === '' || answer === 'y' || answer === 'yes') {
      return { title, description };
    }

    if (answer === 'q' || answer === 'quit' || answer === 'n' || answer === 'no') {
      console.log('\nMR 생성을 건너뜁니다.');
      return null;
    }

    if (answer === 'e' || answer === 'edit') {
      title = await promptEditLines('MR 제목', title);
      description = await promptEditLines('MR 본문', description);
      continue;
    }

    console.log('알 수 없는 입력입니다. Enter, e, q 중 하나를 선택해 주세요.\n');
  }
}
