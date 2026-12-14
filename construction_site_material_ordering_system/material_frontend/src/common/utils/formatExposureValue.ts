import { formatComma } from './formatComma';

/** 서버·FE 공통 — 단가·금액 비공개 표시 */
export const EXPOSURE_NO_PERMISSION = '비공개';

/** 구버전 API 응답 호환 */
const LEGACY_EXPOSURE_DENIED = '권한 없음';

export const isExposureDenied = (value: unknown): boolean =>
  value === EXPOSURE_NO_PERMISSION || value === LEGACY_EXPOSURE_DENIED;

/** 금액·단가 셀 — 숫자면 comma, 비공개면 '비공개' */
export const formatExposureAmount = (
  value: string | number | null | undefined,
): string => {
  if (value === null || value === undefined || value === '') return '';
  if (isExposureDenied(value)) return EXPOSURE_NO_PERMISSION;
  const num = Number(String(value).replace(/,/g, ''));
  if (Number.isNaN(num)) return String(value);
  return num.toLocaleString();
};

/** 입력·readonly 필드 — 클라이언트 viewPrice + 서버 마스킹 */
export const resolveExposureFieldText = (
  value: string | number | null | undefined,
  canViewPrice: boolean,
): string => {
  if (!canViewPrice) return EXPOSURE_NO_PERMISSION;
  if (value === null || value === undefined || value === '') return '';
  if (isExposureDenied(value)) return EXPOSURE_NO_PERMISSION;
  if (value === '신규') return '신규';
  return String(value);
};

/** readonly input — 비공개·신규는 그대로, 숫자만 comma */
export const formatExposureFieldForInput = (
  value: string | number | null | undefined,
  canViewPrice: boolean,
): string => {
  const text = resolveExposureFieldText(value, canViewPrice);
  if (
    text === EXPOSURE_NO_PERMISSION ||
    text === '신규' ||
    text === ''
  ) {
    return text;
  }
  return formatComma(text);
};
