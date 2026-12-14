import {
  classifyExperiencePaymentRows,
  getEffectiveItemSalePriceTotal,
  getExperienceDepositPaymentStats,
  getExperiencePaymentStats,
  getTotalPaidAmount,
  getUnpaidAmount,
  isFirstPaymentStage,
  isSecondPaymentStage,
  splitPaidAmountByTaxType,
} from './paymentCalculations';

import { ExperiencePayItemType } from '../../../../../../../experience/interface';

function paidItem(payAmount: number): ExperiencePayItemType {
  return {
    salesPurchaseHistoryId: 1,
    payType: null,
    paymentType: '1',
    paymentTypeName: '카드',
    payMethod: null,
    payAmount,
    paidAmountTax: 0,
    paidAmountNoTax: 0,
    payDate: null,
    cancellationDate: null,
    payStatus: false,
    payStatusName: '',
    payInstallmentMonth: null,
    payApprovalNo: null,
    payUniqueNo: null,
  };
}

describe('paymentCalculations', () => {
  test('결제 완료 금액을 합산한다', () => {
    expect(getTotalPaidAmount([paidItem(100), paidItem(250)])).toBe(350);
  });

  test('2차 결제 구간(판매 미확정)에서는 draft 총합 기준으로 미수금을 계산한다', () => {
    const unpaid = getUnpaidAmount({
      payDataItemListPaid: [paidItem(300)],
      effectiveItemSalePriceTotal: 1000,
      saleAmount: null,
      saleAt: null,
      totalAmount: 300,
    });

    expect(unpaid).toBe(700);
  });

  test('결제 현황: 선수금 포함·판매가 한도 내 완납 (11+11=22)', () => {
    const stats = getExperiencePaymentStats({
      payDataItemListPaid: [paidItem(11), paidItem(11)],
      itemSalePriceTotal: 22,
      saleAmount: 22,
    });

    expect(stats).toEqual({
      totalAmount: 22,
      completedAmount: 22,
      unpaidAmount: 0,
    });
  });

  test('결제 현황: 선수금+판매 결제 합이 판매가를 넘어도 미수금 0 (11+22→판매가 22)', () => {
    const stats = getExperiencePaymentStats({
      payDataItemListPaid: [paidItem(11), paidItem(22)],
      itemSalePriceTotal: 22,
      saleAmount: 22,
    });

    expect(stats).toEqual({
      totalAmount: 22,
      completedAmount: 22,
      unpaidAmount: 0,
    });
  });

  test('선수금만 결제된 경우 남은 미수금을 표시한다', () => {
    const stats = getExperiencePaymentStats({
      payDataItemListPaid: [paidItem(11)],
      itemSalePriceTotal: 22,
    });

    expect(stats).toEqual({
      totalAmount: 22,
      completedAmount: 11,
      unpaidAmount: 11,
    });
  });

  test('saleAmount가 확정된 경우 saleAmount 기준으로 미수금을 계산한다', () => {
    const unpaid = getUnpaidAmount({
      payDataItemListPaid: [paidItem(300), paidItem(200)],
      effectiveItemSalePriceTotal: 0,
      saleAmount: 1200,
      saleAt: '2026-01-01',
      totalAmount: 300,
    });

    expect(unpaid).toBe(700);
  });

  test('draft 길이가 아이템 수와 일치하면 draft 총합을 사용한다', () => {
    const total = getEffectiveItemSalePriceTotal(
      [
        {
          inventoryId: 1,
          productId: 10,
          side: '좌',
          payAmount: 100,
          serialNumber: 'A',
          productDetailData: null,
        },
        {
          inventoryId: 2,
          productId: 11,
          side: '우',
          payAmount: 200,
          serialNumber: 'B',
          productDetailData: null,
        },
      ],
      [500, 700],
      300,
    );

    expect(total).toBe(1200);
  });

  test('stage 판정은 기존 규칙을 유지한다', () => {
    expect(isFirstPaymentStage([])).toBe(true);
    expect(isFirstPaymentStage([paidItem(100)])).toBe(false);
    expect(isSecondPaymentStage([paidItem(100)], null, null)).toBe(true);
    expect(
      isSecondPaymentStage([paidItem(100), paidItem(50)], null, null),
    ).toBe(false);
  });

  test('1차 결제: 영세를 먼저 채우고 남은 금액을 과세에 배정한다', () => {
    const split = splitPaidAmountByTaxType(1000, [
      { taxType: 'Z', payAmount: 700 },
      { taxType: 'T', payAmount: 300 },
    ]);

    expect(split).toEqual({ paidAmountNoTax: 700, paidAmountTax: 300 });
    expect(split.paidAmountNoTax + split.paidAmountTax).toBe(1000);
  });

  test('1차 결제: 결제금액이 영세 총액보다 적으면 전액 영세에 배정한다', () => {
    const split = splitPaidAmountByTaxType(300, [
      { taxType: 'Z', payAmount: 700 },
      { taxType: 'T', payAmount: 300 },
    ]);

    expect(split).toEqual({ paidAmountNoTax: 300, paidAmountTax: 0 });
  });

  test('2차 결제: 이미 결제된 영세/과세를 차감하고 남은 금액에서 영세 우선 배정한다', () => {
    const split = splitPaidAmountByTaxType(
      500,
      [
        { taxType: 'Z', payAmount: 700 },
        { taxType: 'T', payAmount: 300 },
      ],
      300,
      0,
    );

    expect(split).toEqual({ paidAmountNoTax: 400, paidAmountTax: 100 });
    expect(split.paidAmountNoTax + split.paidAmountTax).toBe(500);
  });

  test('여러 결제 누적 시 품목 원래 금액과 일치한다', () => {
    const targets = [
      { taxType: 'Z', payAmount: 700 },
      { taxType: 'T', payAmount: 300 },
    ];

    const split1 = splitPaidAmountByTaxType(500, targets);
    const split2 = splitPaidAmountByTaxType(
      500,
      targets,
      split1.paidAmountNoTax,
      split1.paidAmountTax,
    );

    const totalNoTax = split1.paidAmountNoTax + split2.paidAmountNoTax;
    const totalTax = split1.paidAmountTax + split2.paidAmountTax;

    expect(totalNoTax).toBe(700);
    expect(totalTax).toBe(300);
  });

  test('영세만 있는 경우 전액 영세에 배정한다', () => {
    const split = splitPaidAmountByTaxType(500, [
      { taxType: 'Z', payAmount: 500 },
    ]);

    expect(split).toEqual({ paidAmountNoTax: 500, paidAmountTax: 0 });
  });

  test('결제 행을 선수금/판매로 분류한다', () => {
    const deposit = { ...paidItem(100), salesPurchaseHistoryId: 1 };
    const sale = { ...paidItem(200), salesPurchaseHistoryId: 2 };
    const cancelledSale = {
      ...paidItem(50),
      salesPurchaseHistoryId: 3,
      payStatus: true,
    };

    const rows = classifyExperiencePaymentRows([
      deposit,
      sale,
      cancelledSale,
    ]);

    expect(rows.map((r) => r.kind)).toEqual(['deposit', 'sale', 'sale']);
    expect(rows[0].label).toBe('선수금 결제');
    expect(rows[1].label).toBe('판매 결제 1차');
    expect(rows[2].label).toBe('결제 취소');
  });

  test('체험 탭 선수금 결제 현황을 계산한다', () => {
    expect(
      getExperienceDepositPaymentStats([paidItem(100)], 300),
    ).toEqual({
      totalAmount: 300,
      completedAmount: 100,
      unpaidAmount: 200,
    });
  });
});
