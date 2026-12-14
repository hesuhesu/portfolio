const COMMENT_MAX_LENGTH = 1000;

/** STT 결과를 기존 자유기술 텍스트에 병합 */
export function mergeSttIntoComment(prev: string, sttText: string): string {
  const trimmedStt = sttText.trim();
  if (!trimmedStt) return prev;

  const trimmedPrev = prev.trim();
  const merged = trimmedPrev
    ? `${trimmedPrev}\n\n${trimmedStt}`
    : trimmedStt;

  return merged.slice(0, COMMENT_MAX_LENGTH);
}

export { COMMENT_MAX_LENGTH };
