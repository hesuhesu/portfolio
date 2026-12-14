/**
 * @file mr-body.mjs
 * @description GitLab MR 제목·본문 자동 생성
 */
import { detectAreaHints } from './commit-message.mjs';

function classifyChangeType(files, diffPatch) {
  const text = `${files.join('\n')}\n${diffPatch}`;
  if (/fix|bug|오류|버그|hotfix/i.test(text)) return 'bugfix';
  if (/test\(|describe\(|MapperTest|ServiceTest/i.test(text)) return 'test';
  if (/refactor|리팩|cleanup|정리/i.test(text)) return 'refactor';
  if (/README|\.md|doc-gen|주석|@file/i.test(text)) return 'docs';
  if (/\.scss|\.css|className|features\//i.test(text)) return 'feature';
  return 'chore';
}

function buildTestPlan(files) {
  const items = ['- [ ] 로컬 빌드·기동 확인'];

  if (files.some((f) => f.startsWith('kmac_frontend/'))) {
    items.push('- [ ] 변경 화면 UI·인터랙션 확인');
    items.push('- [ ] API 연동(네트워크 탭) 확인');
  }
  if (files.some((f) => f.startsWith('kmac_backend/'))) {
    items.push('- [ ] API 응답·에러 코드 확인');
    if (files.some((f) => /mapper|\.xml$/i.test(f))) {
      items.push('- [ ] DB 쿼리·mapper 결과 확인');
    }
  }
  if (files.some((f) => /test|Test/i.test(f))) {
    items.push('- [ ] 관련 단위/통합 테스트 실행');
  }
  if (files.some((f) => f.startsWith('bat-kit/git/') || f.startsWith('bat-kit/'))) {
    items.push('- [ ] 스크립트 dry-run 확인');
  }

  items.push('- [ ] 회귀 없음 확인');
  return items.join('\n');
}

function buildRiskNotes(files, changeType) {
  const notes = [];
  if (files.some((f) => /SecurityConfig|auth|jwt/i.test(f))) {
    notes.push('- 인증·권한 설정 변경 — 로그인/권한 시나리오 확인 필요');
  }
  if (files.some((f) => /mapper|\.xml$/i.test(f))) {
    notes.push('- SQL·mapper 변경 — 데이터 정합성 확인 필요');
  }
  if (changeType === 'refactor') {
    notes.push('- 리팩터링 — 동작 동일성 확인 필요');
  }
  if (notes.length === 0) {
    notes.push('- 특이 리스크 없음 (일반 변경)');
  }
  return notes.join('\n');
}

/**
 * @param {{
 *   files: string[],
 *   commitMessage: string,
 *   branch: string,
 *   targetBranch: string,
 *   diffStat?: string,
 *   diffPatch?: string,
 * }} ctx
 */
export function generateMrContent(ctx) {
  const { files, commitMessage, branch, targetBranch, diffStat = '', diffPatch = '' } = ctx;
  const areas = detectAreaHints(files);
  const changeType = classifyChangeType(files, diffPatch);
  const title = commitMessage.split(/\r?\n/)[0].trim() || '작업 내용 반영';

  const areaSection =
    areas.length > 0 ? areas.map((a) => `- ${a}`).join('\n') : '- (자동 분류 없음)';

  const fileSection = files.map((f) => `- \`${f}\``).join('\n');
  const statSection = diffStat ? `\n\`\`\`\n${diffStat.trim()}\n\`\`\`` : '';

  const description = `## Summary

${commitMessage}

| 항목 | 내용 |
|------|------|
| 유형 | \`${changeType}\` |
| 소스 브랜치 | \`${branch}\` |
| 대상 브랜치 | \`${targetBranch}\` |
| 변경 파일 | ${files.length}개 |

## 변경 영역

${areaSection}

## 변경 파일

${fileSection}

## Diff 통계
${statSection}

## Test plan

${buildTestPlan(files)}

## 리뷰 포인트

${buildRiskNotes(files, changeType)}

---
*bat-kit/git 에서 자동 생성된 MR 초안입니다. 필요 시 본문을 보완해 주세요.*
`;

  return { title, description };
}
