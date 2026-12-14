import type { CallAiPendingListItem } from '../../../../../../api/customer/callAi';
import type { AICallPageItem } from '../interface';

/** 이미 확정 저장된 쪽은 목록·모달 페이지에서 제외한다(부분 확정 대응). */
const isReservePagePending = (row: CallAiPendingListItem) =>
  row.isReservation === 1 &&
  (row.confirmedReserveId == null || row.confirmedReserveId === 0);

const isConsultationPagePending = (row: CallAiPendingListItem) =>
  row.isConsultation === 1 &&
  (row.confirmedConsultationId == null || row.confirmedConsultationId === 0);

/** 통화 AI pending 데이터를 페이지네이션 가능한 예약/상담 단건 페이지로 변환한다. */
export const buildPageItems = (
  rows: CallAiPendingListItem[],
): AICallPageItem[] => {
  const items: AICallPageItem[] = [];
  rows.forEach((row) => {
    if (isReservePagePending(row)) {
      items.push({
        key: `${row.requestId}_reservation`,
        requestId: row.requestId,
        type: 'reservation',
      });
    }
    if (isConsultationPagePending(row)) {
      items.push({
        key: `${row.requestId}_consultation`,
        requestId: row.requestId,
        type: 'consultation',
      });
    }
  });
  return items;
};
