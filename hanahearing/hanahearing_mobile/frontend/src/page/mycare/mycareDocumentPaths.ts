/** 문서함 라우트 경로 */
export const MYCARE_DOCUMENT_PATHS = {
  hub: 'mycare_document',
  modal: 'mycare_document_modal',
} as const;

/** 내 보청기 → 문서함 이동 경로(saleId 있으면 해당 판매 서류만) */
export function buildMyCareDocumentHubPath(options?: {
  saleId?: number | null;
}): string {
  const base = MYCARE_DOCUMENT_PATHS.hub;
  if (options?.saleId != null && options.saleId > 0) {
    return `${base}?saleId=${options.saleId}`;
  }
  return base;
}
