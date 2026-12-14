// 회원 필드 유효성 — 백엔드 MemberValidationPatterns와 동일 규칙

import { formatPhoneNumber } from './format';

/** 글자수 초과 입력 시 공통 메시지 */
export const EXCEED_MAX_LENGTH_MESSAGE =
  '제한된 글자수를 초과 입력할 수 없습니다.';

export const MEMBER_LOGIN_ID_MAX_CHARS = 20;
export const MEMBER_PASSWORD_MAX_CHARS = 16;
export const MEMBER_NAME_MAX_BYTES = 150;
export const MEMBER_EMAIL_MAX_BYTES = 128;
export const MEMBER_PHONE_MAX_CHARS = 13;

const LOGIN_ID_PATTERN = /^(?:[a-z]{5,20}|(?=.*[a-z])(?=.*\d)[a-z0-9]{5,20})$/;
const MEMBER_NAME_PATTERN = /^[가-힣a-zA-Z0-9]+$/;
const MEMBER_EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
/** 02 9·10자리 / 그 외 10·11자리 하이픈 포맷 */
const MEMBER_PHONE_PATTERN =
  /^(?:02-\d{3}-\d{4}|02-\d{4}-\d{4}|\d{3}-\d{3}-\d{4}|\d{3}-\d{4}-\d{4})$/;

/** UTF-8 byte 길이 */
export const getUtf8ByteLength = (value: string): number =>
  new TextEncoder().encode(value).length;

/** 최대 글자수까지 잘라냄 */
export const clampByMaxChars = (value: string, maxChars: number): string =>
  value.length <= maxChars ? value : value.slice(0, maxChars);

/** 최대 byte까지 잘라냄 (문자 단위로 자름) */
export const clampByMaxBytes = (value: string, maxBytes: number): string => {
  if (getUtf8ByteLength(value) <= maxBytes) return value;

  let result = '';
  for (const char of value) {
    const next = result + char;
    if (getUtf8ByteLength(next) > maxBytes) break;
    result = next;
  }
  return result;
};

/** 아이디 검증 실패 코드 */
export type LoginIdErrorCode = 'EMPTY' | 'FORMAT';

export const getLoginIdErrorCode = (value: string): LoginIdErrorCode | null => {
  const trimmed = value?.trim() ?? '';
  if (!trimmed) return 'EMPTY';
  if (!LOGIN_ID_PATTERN.test(trimmed)) return 'FORMAT';
  return null;
};

export const getLoginIdErrorMessage = (code: LoginIdErrorCode): string => {
  switch (code) {
    case 'EMPTY':
      return '아이디를 입력해 주세요.';
    case 'FORMAT':
      return '5~20자 영문 소문자, 숫자로 입력해 주세요.';
    default:
      return '5~20자 영문 소문자, 숫자로 입력해 주세요.';
  }
};

/** 새 비밀번호 검증 실패 코드 */
export type NewPasswordErrorCode = 'EMPTY' | 'LENGTH' | 'WHITESPACE' | 'FORMAT';

/** 새 비밀번호 규칙: 8~16자, 영문 대·소문자/숫자/특수문자 중 2가지 이상 조합 */
export const getNewPasswordErrorCode = (
  value: string,
): NewPasswordErrorCode | null => {
  if (!value) {
    return 'EMPTY';
  }

  if (value.length < 8 || value.length > 16) {
    return 'LENGTH';
  }

  if (/\s/.test(value)) {
    return 'WHITESPACE';
  }

  const typeCount = [
    /[A-Z]/.test(value),
    /[a-z]/.test(value),
    /[0-9]/.test(value),
    /[^A-Za-z0-9]/.test(value),
  ].filter(Boolean).length;

  if (typeCount < 2) {
    return 'FORMAT';
  }

  return null;
};

/** 비밀번호 확인: 미입력 또는 새 비밀번호와 불일치 */
export const isConfirmPasswordMismatch = (
  confirmValue: string,
  newPassword: string,
): boolean => !confirmValue || confirmValue !== newPassword;

/** 검증 코드 → 메시지 */
export const getPasswordValidationMessage = (
  code: NewPasswordErrorCode | 'CONFIRM',
): string => {
  switch (code) {
    case 'EMPTY':
      return '비밀번호를 입력해 주세요.';
    case 'LENGTH':
      return '비밀번호는 8~16자로 입력해 주세요.';
    case 'WHITESPACE':
    case 'FORMAT':
      return '잘못된 형식의 비밀번호입니다.';
    case 'CONFIRM':
      return '비밀번호와 일치하지 않습니다.';
    default:
      return '잘못된 형식의 비밀번호입니다.';
  }
};

/** @deprecated getPasswordValidationMessage 사용 */
export const getPasswordValidationModalMessage = getPasswordValidationMessage;

/** 사용자명 검증 — 빈값은 @NotBlank에서 처리 */
export const getMemberNameErrorCode = (value: string): 'FORMAT' | null => {
  const trimmed = value?.trim() ?? '';
  if (!trimmed) return null;

  if (getUtf8ByteLength(trimmed) > MEMBER_NAME_MAX_BYTES) return 'FORMAT';
  if (!MEMBER_NAME_PATTERN.test(trimmed)) return 'FORMAT';
  return null;
};

export const getMemberNameErrorMessage = (): string => '잘못된 형식입니다.';

/** 이메일 검증 — 빈값은 @NotBlank에서 처리 */
export const getMemberEmailErrorCode = (value: string): 'FORMAT' | null => {
  const trimmed = value?.trim() ?? '';
  if (!trimmed) return null;

  if (getUtf8ByteLength(trimmed) > MEMBER_EMAIL_MAX_BYTES) return 'FORMAT';
  if (!MEMBER_EMAIL_PATTERN.test(trimmed)) return 'FORMAT';
  return null;
};

export const getMemberEmailErrorMessage = (): string => '잘못된 형식입니다.';

/** 연락처 검증 — 빈값 허용(선택 필드) */
export const getMemberPhoneErrorCode = (value: string): 'FORMAT' | null => {
  const trimmed = value?.trim() ?? '';
  if (!trimmed) return null;

  if (trimmed.length > MEMBER_PHONE_MAX_CHARS) return 'FORMAT';
  if (!MEMBER_PHONE_PATTERN.test(trimmed)) return 'FORMAT';
  return null;
};

export const getMemberPhoneErrorMessage = (): string => '잘못된 형식입니다.';

/** 숫자만 추출 후 회원 API 전송용 하이픈 형식 (9~11자리 완성 시) */
export const formatMemberPhoneForApi = (rawValue: string): string => {
  const digits = rawValue.replace(/\D/g, '').slice(0, 11);
  if (!digits) return '';

  // 미완성 입력은 숫자만 반환 — 서버 검증에서 거절
  if (digits.length < 9) return digits;

  // 9자리는 02만 유효 (2-3-4)
  if (digits.length === 9 && !digits.startsWith('02')) return digits;

  return formatPhoneNumber(digits);
};

// 비밀번호 유효성 검사 (레거시)
export const isValidPassword = (value: string): boolean => {
  const regex = /^(?=.*[!@#$%^&*(),.?":{}|<>])(?=.{10,})/;
  return regex.test(value);
};
