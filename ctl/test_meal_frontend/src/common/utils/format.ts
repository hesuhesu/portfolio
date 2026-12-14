/**
 * @file 공통 포맷 유틸
 * @description 숫자 콤마 · 로딩 placeholder · 입력 파싱 · 전화번호 · 마스킹 · 시간
 * @see src/manual/format.md — 함수별 사용 가이드
 */

// ---------------------------------------------------------------------------
// 숫자 표시 (천 단위 콤마)
// ---------------------------------------------------------------------------

/** API·테이블 로딩 전 건수 표시용 */
export const DISPLAY_COUNT_PLACEHOLDER = '-';

/**
 * 숫자·숫자 문자열을 천 단위 콤마로 표시.
 * null/undefined/빈값/NaN → `-`
 */
export const formatNumberComma = (
  value: number | string | null | undefined,
): string => {
  if (value === null || value === undefined || value === '') {
    return DISPLAY_COUNT_PLACEHOLDER;
  }

  const num = typeof value === 'number' ? value : Number(value);

  if (Number.isNaN(num)) return DISPLAY_COUNT_PLACEHOLDER;

  return num.toLocaleString();
};

/** API 응답 전 `-`, 준비 후 천 단위 콤마(0 포함) */
export const formatDisplayCount = (value: number, ready: boolean): string =>
  ready ? formatNumberComma(value) : DISPLAY_COUNT_PLACEHOLDER;

/**
 * 천 단위 콤마 (빈값 → 빈 문자열).
 * 금액 등 “값 없음 = 공백” UI용. 건수 placeholder는 formatNumberComma 사용.
 */
export const formatComma = (
  value: string | number | undefined | null,
): string => {
  if (value === undefined || value === null || value === '') return '';

  const num = Number(String(value).replace(/,/g, ''));
  if (Number.isNaN(num)) return String(value);

  return num.toLocaleString();
};

// ---------------------------------------------------------------------------
// 숫자 입력 · 파싱 (폼)
// ---------------------------------------------------------------------------

/** 표시용 콤마 제거 */
export function stripCommas(value: unknown): string {
  return String(value ?? '').replaceAll(',', '');
}

/** 콤마·비숫자 제거 후 정수 파싱 (실패 시 0) */
export function parseIntSafe(value: unknown): number {
  const digits = stripCommas(value).replace(/[^\d]/g, '');
  return digits ? Number(digits) : 0;
}

/** 콤마 제거 후 number 파싱 (소수 허용, NaN → 0) */
export function parseNumberSafe(value: unknown): number {
  const n = Number(stripCommas(value));
  return Number.isNaN(n) ? 0 : n;
}

/** 정수 입력값 → 천 단위 콤마 문자열 (0 → '') */
export function formatIntWithCommas(value: unknown): string {
  const n = parseIntSafe(value);
  return n ? n.toLocaleString() : '';
}

/**
 * 사용자 타이핑 중 실시간 콤마 삽입.
 * allowDecimal=true 시 소수점 1개 허용.
 */
export function formatNumberInputWithCommas(
  raw: string,
  opts?: { allowDecimal?: boolean },
): string {
  const allowDecimal = opts?.allowDecimal ?? false;
  const cleaned = raw.replace(/[^\d.]/g, '');

  if (!allowDecimal) {
    const digits = cleaned.replaceAll('.', '');
    return digits.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  }

  const [intPart = '', decPart = ''] = cleaned.split('.');
  const intFormatted = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  if (cleaned.includes('.')) return `${intFormatted}.${decPart}`;
  return intFormatted;
}

// ---------------------------------------------------------------------------
// 전화번호
// ---------------------------------------------------------------------------

/** 숫자만 추출 (API 전송·저장용) */
export const stripPhoneDigits = (value: string): string =>
  value.replace(/\D/g, '');

/** 업체 사업자번호 최대 자릿수 */
export const MAX_BUSINESS_NUMBER_DIGIT_LENGTH = 10;

/** 업체 연락처 최대 자릿수 */
export const MAX_COMPANY_PHONE_DIGIT_LENGTH = 20;

/** 입력값에서 숫자만 남기고 최대 자릿수까지 잘라냄 */
export const sanitizeDigitsOnly = (value: string, maxLength: number): string =>
  stripPhoneDigits(value).slice(0, maxLength);

/** 서울(02) 10자리, 그 외 11자리 */
export const getMaxPhoneDigitLength = (digits: string): number =>
  digits.startsWith('02') ? 10 : 11;

/**
 * 숫자만 있는 연락처 → 하이픈 표시
 * - 02: 02-XXX-XXXX / 02-XXXX-XXXX
 * - 010 등: XXX-XXXX-XXXX
 */
export const formatPhoneNumber = (rawValue: string): string => {
  const digits = stripPhoneDigits(rawValue);
  if (!digits) return '';

  if (digits.startsWith('02')) {
    if (digits.length <= 2) return digits;
    if (digits.length <= 5) {
      return digits.replace(/^(\d{2})(\d{1,3})/, '$1-$2');
    }
    if (digits.length <= 9) {
      return digits.replace(/^(\d{2})(\d{3})(\d{1,4})/, '$1-$2-$3');
    }
    return digits.slice(0, 10).replace(/^(\d{2})(\d{4})(\d{4})/, '$1-$2-$3');
  }

  if (digits.length <= 3) return digits;
  if (digits.length <= 6) {
    return digits.replace(/^(\d{3})(\d{1,3})/, '$1-$2');
  }
  if (digits.length <= 10) {
    return digits.replace(/^(\d{3})(\d{3})(\d{1,4})/, '$1-$2-$3');
  }
  return digits.slice(0, 11).replace(/^(\d{3})(\d{4})(\d{4})/, '$1-$2-$3');
};

// ---------------------------------------------------------------------------
// 마스킹
// ---------------------------------------------------------------------------

export type MaskAfterOptions = {
  /** 치환 문자 (기본 `*`) */
  maskChar?: string;
  /** true면 공백·하이픈 등 비가시 문자는 카운트에서 제외 후 N자리 기준 */
  countDigitsOnly?: boolean;
};

/**
 * 앞 N자(또는 N숫자)만 보이고 나머지 마스킹.
 * @example maskAfter('홍길동', 1) → '홍**'
 * @example maskAfter('01012345678', 3, { countDigitsOnly: true }) → '010********'
 */
export const maskAfter = (
  value: string | null | undefined,
  visibleLength: number,
  options?: MaskAfterOptions,
): string => {
  const text = String(value ?? '');
  if (!text || visibleLength <= 0) return text;

  const maskChar = options?.maskChar ?? '*';

  if (options?.countDigitsOnly) {
    let digitSeen = 0;
    let result = '';

    for (const ch of text) {
      if (/\d/.test(ch)) {
        digitSeen += 1;
        result += digitSeen <= visibleLength ? ch : maskChar;
      } else {
        result += digitSeen < visibleLength ? ch : maskChar;
      }
    }
    return result;
  }

  if (visibleLength >= text.length) return text;
  return (
    text.slice(0, visibleLength) + maskChar.repeat(text.length - visibleLength)
  );
};

/**
 * 이름·짧은 텍스트 마스킹 (한글 2자 / 영문 4자 이후 `..`)
 * @deprecated 신규는 maskAfter 사용 권장
 */
export const maskText = (value?: string | null): string => {
  if (!value) return '';

  const text = value.trim();

  if (/^[가-힣]+$/.test(text)) {
    return text.length > 2 ? `${text.slice(0, 2)}..` : text;
  }

  if (/^[a-zA-Z]+$/.test(text)) {
    return text.length > 4 ? `${text.slice(0, 4)}..` : text;
  }

  return text;
};

// ---------------------------------------------------------------------------
// 시간
// ---------------------------------------------------------------------------

/** 초 → `분:초` (예: 125 → `2:05`) */
export const formatTime = (seconds: number): string => {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s.toString().padStart(2, '0')}`;
};
