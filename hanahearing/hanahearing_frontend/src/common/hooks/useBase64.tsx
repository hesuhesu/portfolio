import { useCallback } from 'react';

export function useBase64() {
  // 숫자를 Base64 로 인코딩
  const encode = useCallback((num: number): string => {
    if (typeof num !== 'number' || isNaN(num)) {
      throw new Error('encode: 유효한 숫자를 입력하세요.');
    }
    return btoa(String(num)); // number → string → base64
  }, []);

  // Base64 문자열을 숫자로 디코딩
  const decode = useCallback((base64: string | number): number => {
    try {
      const decoded = atob(String(base64)); // base64 → string
      const num = Number(decoded);
      if (isNaN(num)) {
        throw new Error('decode: Base64 값이 숫자가 아닙니다.');
      }
      return num;
    } catch (e) {
      throw new Error('decode: 잘못된 Base64 문자열입니다.');
    }
  }, []);

  return { encode, decode };
}
