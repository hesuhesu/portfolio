import dayjs from 'dayjs';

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
