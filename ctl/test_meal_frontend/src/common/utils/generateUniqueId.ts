/**
 * @file 클라이언트 고유 ID 생성
 * @description HTTP dev 등 secure context 가 아닐 때 crypto.randomUUID 미지원 폴백
 */

/** 업로드 목록 항목 등 클라이언트 전용 식별자 */
export const generateUniqueId = (): string => {
  if (
    typeof crypto !== 'undefined' &&
    typeof crypto.randomUUID === 'function'
  ) {
    return crypto.randomUUID();
  }

  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (char) => {
    const random = Math.floor(Math.random() * 16);
    const value = char === 'x' ? random : (random & 0x3) | 0x8;
    return value.toString(16);
  });
};
