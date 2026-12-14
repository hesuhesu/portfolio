import {
  docsPreviewSalesFromMiddleCards,
  resolveStep7DocsPreviewSales,
} from '../view/resolveStep7DocsPreviewSales';
import type { ServiceJourneyRes } from '../../../hooks/serviceJourney/useGetServiceJourney';

function journeyStub(
  partial: Partial<ServiceJourneyRes>,
): ServiceJourneyRes {
  return {
    serviceJourneyId: 1,
    customerId: 10,
    saleId: null,
    experienceId: null,
    currentStepNo: 7,
    completedAt: null,
    steps: [],
    ...partial,
  };
}

describe('resolveStep7DocsPreviewSales', () => {
  test('여정 docsPreviewSales만 있어도 활성 대상이 된다', () => {
    const result = resolveStep7DocsPreviewSales({
      journey: journeyStub({
        docsPreviewSaleId: 100,
        docsPreviewSales: [
          { saleId: 100, saleDate: '2026-01-01', saleStatus: 'PAID' },
        ],
      }),
      middleCards: [],
    });
    expect(result.docsPreviewSales).toHaveLength(1);
    expect(result.docsPreviewSaleId).toBe(100);
  });

  test('여정이 비어도 미들카드 sale로 폴백한다', () => {
    const result = resolveStep7DocsPreviewSales({
      journey: journeyStub({
        saleId: null,
        docsPreviewSaleId: null,
        docsPreviewSales: [],
      }),
      middleCards: [
        {
          dataType: 'sale',
          basicData: {
            saleId: 55,
            saleDate: '2026-02-01',
            saleStatus: 'PAID',
          },
        },
      ],
    });
    expect(result.docsPreviewSales).toEqual([
      { saleId: 55, saleDate: '2026-02-01', saleStatus: 'PAID' },
    ]);
    expect(result.docsPreviewSaleId).toBe(55);
  });

  test('대표설정 saleId가 없어도 미들카드만으로 목록을 만든다', () => {
    expect(
      docsPreviewSalesFromMiddleCards([
        { dataType: 'consultation' },
        {
          dataType: 'sale',
          basicData: { saleId: 7, saleDate: null, saleStatus: 'INPROGRESS' },
        },
      ]),
    ).toEqual([
      { saleId: 7, saleDate: null, saleStatus: 'INPROGRESS' },
    ]);
  });
});
