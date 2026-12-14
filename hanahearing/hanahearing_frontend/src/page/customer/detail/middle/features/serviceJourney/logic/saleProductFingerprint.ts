import type { ServiceJourneyRes } from '../../../hooks/serviceJourney/useGetServiceJourney';

/**
 * 판매·체험 제품 구성 비교용 한 줄.
 * inventory/product/side만 본다. 가격(payAmount 등)은 지문에 넣지 않는다.
 */
export type JourneyProductFingerprintItem = {
  inventoryId?: number | string | null;
  productId?: number | string | null;
  side?: string | null;
  hideSide?: string | null;
};

/** itemDataList를 가진 판매·체험 폼(또는 defaultValues) */
export type JourneyProductFingerprintSource =
  | {
      itemDataList?: JourneyProductFingerprintItem[] | null;
    }
  | null
  | undefined;

/**
 * 제품 목록 지문 — 행 순서와 무관하게 정렬한다.
 * 가격만 바뀐 저장은 동일 지문이라 여정 재시작 확인을 띄우지 않는다.
 */
export function productListFingerprint(
  source: JourneyProductFingerprintSource,
): string {
  const items = source?.itemDataList ?? [];
  return items
    .map(
      (i) =>
        `${i?.inventoryId ?? ''}:${i?.productId ?? ''}:${i?.side ?? i?.hideSide ?? ''}`,
    )
    .sort()
    .join('|');
}

/** 판매 카드 저장 비교 — productListFingerprint와 동일 */
export function saleProductFingerprint(
  sale: JourneyProductFingerprintSource,
): string {
  return productListFingerprint(sale);
}

/** 체험 카드 저장 비교 — productListFingerprint와 동일 */
export function experienceProductFingerprint(
  experience: JourneyProductFingerprintSource,
): string {
  return productListFingerprint(experience);
}

/** 착용(스텝8) 이후 진행이 있으면 제품 변경 시 재시작 확인 대상 */
export function shouldOfferJourneyRestartFromStep8(
  journey: ServiceJourneyRes | null | undefined,
): boolean {
  if (!journey) {
    return false;
  }
  if ((journey.currentStepNo ?? 0) >= 8) {
    return true;
  }
  if (journey.completedAt) {
    return true;
  }
  return (journey.steps ?? []).some(
    (s) => (s.stepNo ?? 0) >= 8 && !!s.completedAt,
  );
}
