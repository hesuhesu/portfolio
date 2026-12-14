/**
 * @file 카테고리 원문 검증·정규화 (백엔드 CategoryValidater / CategoryNormUtil FE 대응)
 */
import { parsingCategoryList } from './parsingCategoryList';

/** CategoryValidater.validate — 중첩·짝 없는 괄호만 거부 */
export const validateCategoryBraces = (input?: string | null): boolean => {
  if (input == null || !String(input).trim()) return true;
  let depth = 0;
  for (const ch of input) {
    if (ch === '{') {
      depth += 1;
      if (depth > 1) return false;
    } else if (ch === '}') {
      depth -= 1;
      if (depth < 0) return false;
    }
  }
  return depth === 0;
};

const trimToEmpty = (value?: string | null) => (value ?? '').trim();

/** CategoryParser.parseCategory FE 대응 */
export const parseCategoryNorm = (raw?: string | null) =>
  parsingCategoryList(trimToEmpty(raw));

/** siteId + 원문 cat1~3 — 엑셀 내·LS 중복 키 (백엔드 category_hash 입력과 동일 문자열 규칙) */
export const buildCategoryRawKey = (
  siteId: number,
  c1?: string | null,
  c2?: string | null,
  c3?: string | null,
) => `${siteId}\0${trimToEmpty(c1)}\0${trimToEmpty(c2)}\0${trimToEmpty(c3)}`;

/** 엑셀 업로드 — 자재구분 정규화 (MaterialFileUploadService) */
export const normalizeMaterialUploadTypeName = (
  raw?: string | null,
): { typeName: string; error?: string } => {
  let typeName = trimToEmpty(raw);
  if (!typeName) typeName = '주자재';
  typeName = typeName.trim();
  if (typeName === '주자재') return { typeName };
  if (typeName === '소모자재,기타') return { typeName };
  return { typeName: '소모자재,기타' };
};

/** 엑셀 업로드 — 지급구분 검증 */
export const normalizeMaterialUploadSupplyName = (
  raw?: string | null,
): { supplyName: string; error?: string } => {
  const supplyName = trimToEmpty(raw);
  if (!supplyName) {
    return { supplyName: '', error: "'지급구분'열에 데이터가 없습니다." };
  }
  if (supplyName === '지급' || supplyName === '미지급') {
    return { supplyName };
  }
  return {
    supplyName,
    error: "'지급구분'열은 '지급' 또는 '미지급'만 입력 가능합니다.",
  };
};
