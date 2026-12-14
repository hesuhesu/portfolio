import type {
  MyCareDocumentCategory,
  MyCareDocumentItem,
} from '../model/mycareDocumentTypes';

/** 검색어·카테고리로 문서 목록 필터 */
export function filterMyCareDocuments(
  items: MyCareDocumentItem[],
  category: MyCareDocumentCategory,
  keyword: string,
): MyCareDocumentItem[] {
  const normalizedKeyword = keyword.trim().toLowerCase();

  return items.filter((item) => {
    const categoryMatched =
      category === 'all' || item.category === category;
    const keywordMatched =
      normalizedKeyword.length === 0 ||
      item.title.toLowerCase().includes(normalizedKeyword);
    return categoryMatched && keywordMatched;
  });
}

/** 판매(sale) ID로 문서 목록 제한 — insurance_document.sale_id 기준 */
export function filterMyCareDocumentsBySaleId(
  items: MyCareDocumentItem[],
  saleId: number | null | undefined,
): MyCareDocumentItem[] {
  if (saleId == null || saleId <= 0) {
    return items;
  }
  return items.filter((item) => item.saleId === saleId);
}

/** 요약 카드용 카테고리별 건수 */
export function countMyCareDocumentsByCategory(
  items: MyCareDocumentItem[],
): Record<'all' | 'contract' | 'subsidy', number> {
  return {
    all: items.length,
    contract: items.filter((item) => item.category === 'contract').length,
    subsidy: items.filter((item) => item.category === 'subsidy').length,
  };
}
