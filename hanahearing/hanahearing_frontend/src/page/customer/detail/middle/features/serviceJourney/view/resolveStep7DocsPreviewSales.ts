import type { DocsPreviewSaleOption } from '../../modal/serviceJourney/ServiceJourneyStep7DocsPreviewInner';
import type { ServiceJourneyRes } from '../../../hooks/serviceJourney/useGetServiceJourney';

/** 미들카드 sale 행에서 스텝7 문서 미리보기/출력용 옵션 추출 */
export function docsPreviewSalesFromMiddleCards(
  cards: unknown[] | null | undefined,
): DocsPreviewSaleOption[] {
  if (!Array.isArray(cards) || cards.length === 0) {
    return [];
  }
  const byId = new Map<number, DocsPreviewSaleOption>();
  for (const raw of cards) {
    const card = raw as {
      dataType?: string;
      basicData?: {
        saleId?: number | null;
        saleDate?: string | null;
        saleStatus?: string | null;
      } | null;
      saleId?: number | null;
    };
    if (card?.dataType !== 'sale') {
      continue;
    }
    const saleId = Number(card.basicData?.saleId ?? card.saleId ?? 0);
    if (!(saleId > 0) || byId.has(saleId)) {
      continue;
    }
    byId.set(saleId, {
      saleId,
      saleDate: card.basicData?.saleDate ?? null,
      saleStatus: card.basicData?.saleStatus ?? null,
    });
  }
  return Array.from(byId.values());
}

/**
 * 스텝7 「전달」문서 대상 판매 목록.
 * 대표설정(journey.saleId)과 무관 — 여정 GET docsPreview* 우선, 미들카드 sale 폴백.
 */
export function resolveStep7DocsPreviewSales(args: {
  journey?: ServiceJourneyRes | null;
  middleCards?: unknown[] | null;
}): {
  docsPreviewSales: DocsPreviewSaleOption[];
  docsPreviewSaleId: number | null;
} {
  const fromJourney = (args.journey?.docsPreviewSales ?? []).filter(
    (s) => s?.saleId != null && Number(s.saleId) > 0,
  ) as DocsPreviewSaleOption[];
  const fromMiddle = docsPreviewSalesFromMiddleCards(args.middleCards);

  const byId = new Map<number, DocsPreviewSaleOption>();
  for (const s of [...fromJourney, ...fromMiddle]) {
    if (!byId.has(s.saleId)) {
      byId.set(s.saleId, s);
    }
  }
  const docsPreviewSales = Array.from(byId.values());

  const preferred = args.journey?.docsPreviewSaleId;
  const docsPreviewSaleId =
    preferred != null &&
    preferred > 0 &&
    docsPreviewSales.some((s) => s.saleId === preferred)
      ? preferred
      : (docsPreviewSales[0]?.saleId ?? null);

  return { docsPreviewSales, docsPreviewSaleId };
}
