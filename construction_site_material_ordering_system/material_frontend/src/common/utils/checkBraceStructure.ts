/**
 * 카테고리 중괄호 문법 검사.
 * - 동일 필드에 `{유사어1, 유사어2}` 그룹 여러 개 허용
 * - 중첩·짝 없는 괄호만 오류
 */
type BraceCheckResult = {
  hasNestedBrace: boolean;
  hasInvalidBrace: boolean;
};

export function checkBraceStructure(text: string): BraceCheckResult {
  if (!text?.trim()) {
    return { hasNestedBrace: false, hasInvalidBrace: false };
  }

  let depth = 0;
  let hasNestedBrace = false;
  let hasInvalidBrace = false;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];

    if (ch === '{') {
      depth++;

      // 중첩 감지
      if (depth > 1) {
        hasNestedBrace = true;
      }
    }

    if (ch === '}') {
      depth--;

      // 닫히는 괄호가 먼저 나온 경우
      if (depth < 0) {
        hasInvalidBrace = true;
        depth = 0;
      }
    }
  }

  // 열리고 안 닫힌 경우
  if (depth !== 0) {
    hasInvalidBrace = true;
  }

  return {
    hasNestedBrace,
    hasInvalidBrace,
  };
}
