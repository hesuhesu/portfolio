/**
 * @file 템플릿 문서유형 정규화
 * @description API·DB는 B/L, INV, P/L(레거시 BL, PL 호환) — 폼·필터는 BL, INV, PL 코드 사용
 */

export type TemplateDocumentTypeCode = 'BL' | 'INV' | 'PL';

const TYPE_TO_CODE: Record<string, TemplateDocumentTypeCode> = {
  BL: 'BL',
  'B/L': 'BL',
  INV: 'INV',
  PL: 'PL',
  'P/L': 'PL',
};

/** API·폼 type 문자열 → BL | INV | PL */
export const normalizeTemplateDocumentType = (
  type?: string | null,
): TemplateDocumentTypeCode | null => {
  if (!type) return null;
  const trimmed = type.trim();
  return TYPE_TO_CODE[trimmed] ?? TYPE_TO_CODE[trimmed.toUpperCase()] ?? null;
};

/** B/L 탭 필터 */
export const isTemplateDocumentTypeBl = (type?: string | null): boolean =>
  normalizeTemplateDocumentType(type) === 'BL';

/** Invoice(INV) 템플릿 필터 */
export const isTemplateDocumentTypeInv = (type?: string | null): boolean =>
  normalizeTemplateDocumentType(type) === 'INV';

/** P/L 템플릿 필터 */
export const isTemplateDocumentTypePl = (type?: string | null): boolean =>
  normalizeTemplateDocumentType(type) === 'PL';

/** INV + P/L 탭 필터 */
export const isTemplateDocumentTypeInvOrPl = (
  type?: string | null,
): boolean => {
  const code = normalizeTemplateDocumentType(type);
  return code === 'INV' || code === 'PL';
};

/** 목록·셀렉트 표시용 라벨 */
export const formatTemplateDocumentTypeLabel = (
  type?: string | null,
): string => {
  const code = normalizeTemplateDocumentType(type);
  if (code === 'BL') return 'B/L';
  if (code === 'INV') return 'INVOICE';
  if (code === 'PL') return 'P/L';
  return type ?? '-';
};
