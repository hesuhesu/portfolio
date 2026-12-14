import dayjs from 'dayjs';

/** 백엔드 PromotionPriceApplicator.isWithinPromotionPeriod 와 동일(시작·종료 NULL = 무제한, 경계 포함). */
export function isWithinPromotionPeriod(
  promotionStartDate: string | null | undefined,
  promotionEndDate: string | null | undefined,
  today: dayjs.Dayjs = dayjs(),
): boolean {
  const d = today.startOf('day');
  if (promotionStartDate && dayjs(promotionStartDate).isValid()) {
    const start = dayjs(promotionStartDate).startOf('day');
    if (d.isBefore(start)) {
      return false;
    }
  }
  if (promotionEndDate && dayjs(promotionEndDate).isValid()) {
    const end = dayjs(promotionEndDate).startOf('day');
    if (d.isAfter(end)) {
      return false;
    }
  }
  return true;
}
