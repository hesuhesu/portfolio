/** 포인트 마일스톤·적립 정책 — DB 연동 */
export { calculateRoundEarnPoints } from '@/page/listening-record/constants/emaPointPolicy';

export const DAILY_ROUND_COUNT = 4;

/** 최대 일일 적립포인트 — DB 정책값 기반 */
export function calcMaxDailyEarnPoints(
  emaCompletePoints: number,
  emaCommentPoints: number,
): number {
  return DAILY_ROUND_COUNT * (emaCompletePoints + emaCommentPoints);
}

export const EXCHANGE_ICON_FILES = [
  'exchange_ico1.svg',
  'exchange_ico2.svg',
  'exchange_ico3.svg',
] as const;

export const GIFT_CODE = {
  POINT_CASH: 'POINT_CASH',
  REPAIR_COUPON: 'REPAIR_COUPON',
  UPGRADE_COUPON: 'UPGRADE_COUPON',
} as const;

export const GIFT_ICON_BY_CODE: Record<string, string> = {
  [GIFT_CODE.POINT_CASH]: 'exchange_ico1.svg',
  [GIFT_CODE.REPAIR_COUPON]: 'exchange_ico2.svg',
  [GIFT_CODE.UPGRADE_COUPON]: 'exchange_ico3.svg',
};

export const COUPON_DETAIL_ICON_BY_CODE: Record<
  string,
  { grey: string; white: string }
> = {
  [GIFT_CODE.REPAIR_COUPON]: {
    grey: 'ico_fix-grey.svg',
    white: 'ico_fix-white.svg',
  },
  [GIFT_CODE.UPGRADE_COUPON]: {
    grey: 'exchange_ico3.svg',
    white: 'exchange_ico3.svg',
  },
};

export const CASH_EXCHANGE_MIN_POINTS = 500;

export function formatPointAmount(value: number): string {
  return value.toLocaleString('ko-KR');
}

export function resolveGiftIcon(code: string, index: number): string {
  return (
    GIFT_ICON_BY_CODE[code] ??
    EXCHANGE_ICON_FILES[index % EXCHANGE_ICON_FILES.length]
  );
}

export function isCashExchangeGift(code: string): boolean {
  return code === GIFT_CODE.POINT_CASH;
}
