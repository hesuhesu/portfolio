import {
  ExperienceDetailResType,
  ExperiencePayItemType,
} from '../../../../../../../experience/interface';

type UnpaidAmountParams = {
  payDataItemListPaid: ExperiencePayItemType[];
  effectiveItemSalePriceTotal: number;
  saleAmount?: number | null;
  saleAt?: string | null;
  totalAmount: number;
};

/** 0원 선수금 자동결제 레거시: paid_at은 있으나 sales_purchase_history가 없는 건 */
function isZeroDepositPaidWithoutHistory(
  activePayments: ExperiencePayItemType[],
  paidAt?: string | null,
  depositAmount?: number | null,
): boolean {
  return (
    activePayments.length === 0 && !!paidAt && Number(depositAmount ?? 0) === 0
  );
}

function buildSyntheticZeroDepositPayment(
  paidAt: string,
): ExperiencePayItemType {
  return {
    payAmount: 0,
    payDate: paidAt,
    payStatus: false,
    paymentType: '2',
    paymentTypeName: '현금',
    payStatusName: '결제 완료',
  } as ExperiencePayItemType;
}

/** 카드·결제 UI용 활성 결제 목록 (0원 선수금 레거시 보정 포함) */
export function resolveActiveExperiencePayments(
  paymentItemInfo: ExperiencePayItemType[] | undefined,
  paidAt?: string | null,
  depositAmount?: number | null,
): ExperiencePayItemType[] {
  const active = paymentItemInfo?.filter((p) => !p.payStatus) ?? [];
  if (isZeroDepositPaidWithoutHistory(active, paidAt, depositAmount)) {
    return [buildSyntheticZeroDepositPayment(paidAt!)];
  }
  return active;
}

/** 결제 이력 테이블 표시용 (레거시 0원 선수금 1행 보정) */
export function resolveExperiencePaymentItemInfoForDisplay(
  paymentItemInfo: ExperiencePayItemType[] | undefined,
  paidAt?: string | null,
  depositAmount?: number | null,
): ExperiencePayItemType[] {
  if (paymentItemInfo?.length) {
    return paymentItemInfo;
  }
  if (paidAt && Number(depositAmount ?? 0) === 0) {
    return [buildSyntheticZeroDepositPayment(paidAt)];
  }
  return [];
}

/** 체험 카드 탭 분리용 — 선수금(1차) vs 판매(2차+) 결제 행 */
export type ExperiencePaymentRowKind = 'deposit' | 'sale';

export type ClassifiedExperiencePaymentRow = {
  item: ExperiencePayItemType;
  /** 활성(미취소) 결제 순번. 취소 행은 직전 활성 순번을 유지 */
  activeIndex: number;
  kind: ExperiencePaymentRowKind;
  label: string;
};

/**
 * 표시용 결제 목록을 선수금/판매로 분류한다.
 * 활성 1번째 = 선수금, 이후 활성 = 판매 N차. 취소 행은 그 시점의 활성 순번 기준으로 탭에 귀속.
 */
export function classifyExperiencePaymentRows(
  displayPaymentItemInfo: ExperiencePayItemType[],
): ClassifiedExperiencePaymentRow[] {
  let activeIndex = 0;

  return displayPaymentItemInfo.map((item) => {
    if (!item.payStatus) {
      activeIndex += 1;
      const kind: ExperiencePaymentRowKind =
        activeIndex === 1 ? 'deposit' : 'sale';
      const label =
        activeIndex === 1 ? '선수금 결제' : `판매 결제 ${activeIndex - 1}차`;
      return { item, activeIndex, kind, label };
    }

    const kind: ExperiencePaymentRowKind =
      activeIndex <= 1 ? 'deposit' : 'sale';
    return {
      item,
      activeIndex,
      kind,
      label: '결제 취소',
    };
  });
}

/** 체험 탭용 선수금(보증금) 결제 현황 */
export function getExperienceDepositPaymentStats(
  payDataItemListPaid: ExperiencePayItemType[],
  depositAmount?: number | null,
) {
  const totalAmount = Number(depositAmount ?? 0);
  const completedAmount =
    payDataItemListPaid.length > 0
      ? Number(payDataItemListPaid[0]?.payAmount ?? 0)
      : 0;

  return {
    totalAmount,
    completedAmount,
    unpaidAmount: Math.max(0, totalAmount - completedAmount),
  };
}

/** 결제 완료 건(payStatus=false)만 합산한다. */
export function getTotalPaidAmount(
  payDataItemListPaid: ExperiencePayItemType[],
): number {
  return (
    payDataItemListPaid?.reduce(
      (sum, item) => sum + (item.payAmount ?? 0),
      0,
    ) ?? 0
  );
}

/** 2차 결제 전 구간 규칙을 반영해 미수금을 계산한다. */
export function getUnpaidAmount({
  payDataItemListPaid,
  effectiveItemSalePriceTotal,
  saleAmount,
  saleAt,
  totalAmount,
}: UnpaidAmountParams): number {
  const totalPaid = getTotalPaidAmount(payDataItemListPaid);

  if (payDataItemListPaid.length >= 1 && !saleAt && !saleAmount) {
    return Math.max(0, effectiveItemSalePriceTotal - totalPaid);
  }

  if (saleAmount) {
    return Math.max(0, saleAmount - Math.min(totalPaid, saleAmount));
  }

  return Math.max(0, totalAmount - totalPaid);
}

type PaymentStatsParams = {
  payDataItemListPaid: ExperiencePayItemType[];
  itemSalePriceTotal: number;
  saleAmount?: number | null;
};

/** 품목 판매가 합계(확정 saleAmount 우선) */
export function resolveExperienceSalePriceTotal(
  itemSalePriceTotal: number,
  saleAmount?: number | null,
): number {
  return saleAmount ?? itemSalePriceTotal;
}

/** 결제 현황 요약(총액·완납·미수) — 선수금 포함 전체 결제액을 판매가 한도 내에서 반영 */
export function getExperiencePaymentStats({
  payDataItemListPaid,
  itemSalePriceTotal,
  saleAmount,
}: PaymentStatsParams) {
  const salePriceTotal = resolveExperienceSalePriceTotal(
    itemSalePriceTotal,
    saleAmount,
  );
  const totalPaid = getTotalPaidAmount(payDataItemListPaid);
  // 선수금·판매 결제 모두 포함하되, 판매가를 초과한 금액은 완납으로 잡지 않음
  const completedAmount = Math.min(totalPaid, salePriceTotal);

  return {
    totalAmount: salePriceTotal,
    completedAmount,
    unpaidAmount: salePriceTotal - completedAmount,
  };
}

/** draft 값이 유효하면 draft 총합, 아니면 서버 총합을 사용한다. */
export function getEffectiveItemSalePriceTotal(
  itemDataList: ExperienceDetailResType[] | undefined,
  draftItemPayAmounts: number[],
  itemSalePriceTotal: number,
): number {
  if (
    itemDataList?.length &&
    draftItemPayAmounts.length === itemDataList.length
  ) {
    return draftItemPayAmounts.reduce((a, b) => a + b, 0);
  }

  return itemSalePriceTotal;
}

/** 2차 결제 구간(선수금 결제 후 판매 미확정)을 판정한다. */
export function isSecondPaymentStage(
  payDataItemListPaid: ExperiencePayItemType[],
  saleAt?: string | null,
  saleAmount?: number | null,
): boolean {
  return payDataItemListPaid.length === 1 && !saleAt && !saleAmount;
}

/** 현재 결제가 1차(선수금)인지 판정한다. */
export function isFirstPaymentStage(
  payDataItemListPaid: ExperiencePayItemType[],
): boolean {
  return payDataItemListPaid.length === 0;
}

type TaxTarget = {
  taxType?: string;
  payAmount: number;
};

/** 상품 taxType 기준으로 결제금액을 영세 우선 차감하여 과세/영세에 배분한다. */
export function splitPaidAmountByTaxType(
  currentPaymentAmount: number,
  targets: TaxTarget[],
  paidNoTax: number = 0,
  paidTax: number = 0,
): { paidAmountNoTax: number; paidAmountTax: number } {
  const isNoTax = (t: string | undefined) => t === 'Z' || t === '2';
  const isTax = (t: string | undefined) => t === 'T' || t === '1';

  const totalNoTax = targets.reduce(
    (acc, cur) => acc + (isNoTax(cur.taxType) ? cur.payAmount : 0),
    0,
  );
  const totalTax = targets.reduce(
    (acc, cur) => acc + (isTax(cur.taxType) ? cur.payAmount : 0),
    0,
  );

  const remainNoTax = Math.max(0, totalNoTax - paidNoTax);
  const remainTax = Math.max(0, totalTax - paidTax);
  const allocatedNoTax = Math.min(remainNoTax, currentPaymentAmount);
  const allocatedTax = Math.min(
    remainTax,
    currentPaymentAmount - allocatedNoTax,
  );

  return { paidAmountNoTax: allocatedNoTax, paidAmountTax: allocatedTax };
}
