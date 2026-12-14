/**
 * 마스킹 처리
 * - 1자: 그대로 표시
 * - 2자: 첫자 + "*" (예: ab → a*)
 * - 3자 이상: 첫자 + "*" 반복 + 끝자 (예: user123 → u****3)
 *
 * @param str 마스킹할 문자열
 * @return 마스킹된 문자열
 */
export const maskStr = (
  str: string | null | undefined,
): string | null | undefined => {
  if (!str) {
    return str;
  }

  const length = str.length;

  if (length === 1) {
    return str;
  }

  if (length === 2) {
    return str.charAt(0) + '*';
  }

  // 3자 이상
  let masked = str.charAt(0);
  for (let i = 1; i < length - 1; i++) {
    masked += '*';
  }
  masked += str.charAt(length - 1);

  return masked;
};
