import dayjs from 'dayjs';
import {
  SaleItemType,
  SalePayItemMapType,
  SalePayItemType,
} from '../interface';

/**
 * 일반 판매 보증 만료일 표시.
 * 취소되지 않은 결제를 발생 시각 순으로 쌓아 품목 판매가 합 이상이 되는 행의
 * 일시(수정 일시가 있으면 수정 일시)에 보증개월을 더한다.
 * 미수금이 있으면 빈 문자열. 백엔드 SaleFullPaymentResolver와 같은 정의다.
 */
export function formatSaleWarrantyEndDate(
  payData: SalePayItemMapType | null | undefined,
  itemDataList: SaleItemType[] | null | undefined,
  warrantyPeriod: string | number | null | undefined,
): string {
  const fullPaymentAt = resolveFullPaymentAt(payData, itemDataList);
  if (!fullPaymentAt || !dayjs(fullPaymentAt).isValid()) {
    return '';
  }
  const months = Number(warrantyPeriod ?? 0);
  return dayjs(fullPaymentAt)
    .add(Number.isFinite(months) ? months : 0, 'months')
    .format('YYYY-MM-DD');
}

function resolveFullPaymentAt(
  payData: SalePayItemMapType | null | undefined,
  itemDataList: SaleItemType[] | null | undefined,
): string | null {
  const activePayments = (payData?.payItemDataList ?? []).filter(
    (payment) => payment && !payment.payStatus,
  );
  if (activePayments.length === 0) {
    return null;
  }

  const saleItemTotal = (itemDataList ?? []).reduce((sum, item) => {
    const amount = Number(item?.payAmount ?? 0);
    return sum + (Number.isFinite(amount) ? amount : 0);
  }, 0);

  const ordered = [...activePayments].sort(compareByOccurredAt);
  let runningPaid = 0;
  for (const payment of ordered) {
    const amount = Number(payment.payAmount ?? 0);
    runningPaid += Number.isFinite(amount) ? amount : 0;
    if (runningPaid >= saleItemTotal) {
      const effectiveAt = payment.modifiedPayDate || payment.payDate;
      return effectiveAt || null;
    }
  }
  return null;
}

function compareByOccurredAt(
  left: SalePayItemType,
  right: SalePayItemType,
): number {
  const leftAt = occurredMillis(left.payDate);
  const rightAt = occurredMillis(right.payDate);
  if (leftAt !== rightAt) {
    return leftAt - rightAt;
  }
  return (
    (left.salesPurchaseHistoryId ?? 0) - (right.salesPurchaseHistoryId ?? 0)
  );
}

function occurredMillis(payDate: string | null | undefined): number {
  const parsed = dayjs(payDate ?? '');
  return parsed.isValid() ? parsed.valueOf() : Number.MAX_SAFE_INTEGER;
}
