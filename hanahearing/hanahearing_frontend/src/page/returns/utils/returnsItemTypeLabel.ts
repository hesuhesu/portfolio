const HEARING_AID_CATEGORY_ID = 1;

/** 반품 품목 종류 표시 — 보청기면 귓속/귀걸이, 아니면 카테고리명 */
export function formatReturnsItemTypeLabel(
  productData:
    | {
        categoryId?: number;
        categoryName?: string;
        hearingAidTypeKor?: string;
      }
    | null
    | undefined,
): string {
  if (!productData) return '-';
  const isHearingAid =
    productData.categoryId === HEARING_AID_CATEGORY_ID ||
    productData.categoryName === '보청기';
  if (!isHearingAid) {
    return productData.categoryName?.trim() || '-';
  }
  if (productData.hearingAidTypeKor === 'B') return '귓속형';
  if (productData.hearingAidTypeKor) return '귀걸이형';
  return '보청기';
}
