/**
 * 체험 카드 ↔ 판매 연동 UI 헬퍼.
 * 체험 카드의 판매 탭에서 2차(판매) 결제가 가능하다.
 * (별도 CardSale 과 연동·병행되는 개념이지, 체험 카드에서 판매를 막는 정책이 아님)
 */

type ExperienceSaleCard = {
  saleAt?: string | null;
  retrieveAt?: string | null;
};

/** 카드 전용(현장청음)이 아니면 체험|판매 탭 노출 */
export function shouldShowExperienceSaleTab(isCardOnly: boolean): boolean {
  return !isCardOnly;
}

/** 판매 탭에서 판매 결제(2차+) CTA 노출 — 선수금 완료·미판매·미회수 */
export function canStartExperienceSalePayment(
  card: ExperienceSaleCard,
  activePaidCount: number,
): boolean {
  if (card.saleAt || card.retrieveAt) {
    return false;
  }
  return activePaidCount >= 1;
}
