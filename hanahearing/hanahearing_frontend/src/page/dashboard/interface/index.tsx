import dayjs from 'dayjs';

/** GET /api/mainpage/memo 응답 항목 */
export interface MainpageMemo {
  memoId: number;
  date: string;
  memo: string;
  customerId: number;
  customerName?: string;
  customerAlias?: string;
  createdAt?: string;
  managerId?: number;
  managerName?: string;
  franchiseId?: number;
  franchiseName?: string;
  /** 메모 확인 여부 (상세·목록) */
  isCheck?: boolean;
}

export interface PostMainpageCalendarApiForm {
  franchiseId: number | null;
  startDate: string;
  endDate: string;
  renderKey?: boolean;
  mode: number;
  viewDate: string;
}
export const defaultPostScheduleCalendarApiForm: PostMainpageCalendarApiForm = {
  franchiseId: null,
  startDate: dayjs().startOf('week').format('YYYY-MM-DD'),
  endDate: dayjs().endOf('week').add(1, 'day').format('YYYY-MM-DD'),
  renderKey: false,
  mode: 1,
  viewDate: dayjs().startOf('week').format('YYYY-MM-DD'),
};

export interface PostReserveApiForm {
  customerId: number;
  managerId: number;
  franchiseId: number;
  reserveAt: string;
  reserveEndAt: string;
  purpose: number;
  content: string;
  hearingAidIdList: number[];
}

export const defaultPostReserveApiForm: PostReserveApiForm = {
  customerId: 0,
  managerId: 0,
  franchiseId: 0,
  reserveAt: dayjs().toISOString(),
  reserveEndAt: dayjs().add(30, 'minute').toISOString(),
  purpose: 1,
  content: '',
  hearingAidIdList: [],
};
