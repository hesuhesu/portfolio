import dayjs from 'dayjs';

export interface FranchiseListForm {
  franchiseId: string;
  centerName: string;
  userId: number;
}

// export interface GetScheduleFranchiseIdListApiForm {
//   limit: number;
//   pageNo: number;
//   franchiseId: number | null;
//   startDate: string; // ISO 8601 형식의 날짜 문자열
//   endDate: string; // ISO 8601 형식의 날짜 문자열
//   keyword: string;
//   repairType: string;
// }
// export const defaulGetScheduleFranchiseIdListApiForm: GetScheduleFranchiseIdListApiForm =
//   {
//     limit: 10,
//     pageNo: 1,
//     franchiseId: null,
//     startDate: dayjs().subtract(6, 'month').format('YYYY-MM-DD'),
//     endDate: dayjs().format('YYYY-MM-DD'),
//     keyword: '',
//     repairType: '',
//   };

export interface GetScheduleFranchiseIdListForm {
  itemList: {
    repairId: number;
    repairDate: string; // 날짜 문자열 (YYYY-MM-DD)
    hearingAidInfoId: number;
    productName: string;
    customerId: number;
    customerName: string;
    customerAlias?: string;
    repairPrice: string;
    repairStatus: string;
    repairStatusName: string;
    delivered: boolean;
  }[];
  total: number;
}
export interface ScheduleApiForm {
  franchiseId: number | null;
  customerId: number | null;
  tab: string;
  keyword: string;
  userId: number[];
  startDate: string;
  endDate: string;
  date: string;
  mode: number;
  viewDate: string;
}
export const defaultScheduleApiForm: ScheduleApiForm = {
  franchiseId: null,
  customerId: null,
  tab: '0',
  keyword: '',
  userId: [],
  startDate: '',
  endDate: '',
  date: '',
  mode: 1,
  viewDate: '',
};

export interface ScheduleCalendarApiForm {
  franchiseId: number | null;
  userId: number[];
  startDate: string;
  endDate: string;
  mode?: number;
  viewDate?: string;
}
// 조회 범위는 FullCalendar datesSet이 searchParams에 채운 뒤 API 호출 (월 1~말일 fallback 없음)
export const defaultScheduleCalendarApiForm: ScheduleCalendarApiForm = {
  franchiseId: null,
  userId: [],
  startDate: '',
  endDate: '',
  mode: 1,
  viewDate: dayjs().format('YYYY-MM-DD'),
};

export interface ScheduleCardApiForm {
  franchiseId: number | null;
  customerId: number | null;
  userId: number | null;
  tab: string;
  keyword: string;
  date: string;
}
export const defaultScheduleCardApiForm: ScheduleCardApiForm = {
  franchiseId: null,
  customerId: null,
  userId: null,
  tab: '0',
  keyword: '',
  date: dayjs().format('YYYY-MM-DD'),
};
