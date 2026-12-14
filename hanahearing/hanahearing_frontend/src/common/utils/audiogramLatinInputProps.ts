import type { InputHTMLAttributes } from 'react';

type LatinInputMode = 'text' | 'decimal';

/** 오디오그램 값 입력란 — 포커스 시 한글 IME 차단·영문(숫자) 입력 유도 */
export function getAudiogramLatinInputProps(
  inputMode: LatinInputMode = 'text',
) {
  return {
    lang: 'en',
    inputMode,
    autoComplete: 'off',
    spellCheck: false,
    onFocus: (e: React.FocusEvent<HTMLInputElement>) => {
      e.currentTarget.lang = 'en';
    },
    // 한글 조합(IME) 시작 차단
    onCompositionStart: (e: React.CompositionEvent<HTMLInputElement>) => {
      e.preventDefault();
    },
  } satisfies Pick<
    InputHTMLAttributes<HTMLInputElement>,
    | 'lang'
    | 'inputMode'
    | 'autoComplete'
    | 'spellCheck'
    | 'onFocus'
    | 'onCompositionStart'
  >;
}

export const audiogramCommaLatinInputProps =
  getAudiogramLatinInputProps('text');
export const audiogramNumericLatinInputProps =
  getAudiogramLatinInputProps('decimal');
