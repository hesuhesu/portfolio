import dayjs from 'dayjs';

export interface GetHqProcessHistoryApiForm {
  /** 본부 처리 내역 검색 [요청] */
  franchiseId: string;
  type: string; // 구분 0.전체, 1.주문, 2.수리, 3기타
  fromDate: string; // 시작일
  toDate: string; // 종료일
  chargeId: string | null; // 담당자 id
  limit: string;
  pageNo: string;
  sortBy?: string | null;
  sortDir?: 'asc' | 'desc' | null;
}
export const defaultGetHqProcessHistoryApiForm: GetHqProcessHistoryApiForm = {
  franchiseId: '-1',
  type: '0',
  fromDate: dayjs().subtract(6, 'month').format('YYYY-MM-DD'), // 6개월 전
  toDate: dayjs().format('YYYY-MM-DD'),
  chargeId: '',
  limit: '10',
  pageNo: '1',
  sortBy: null,
  sortDir: null,
};
export interface GetHqProcessHistoryForm {
  /** 본부 처리 내역 검색 [응답] */
  list: GetHqProcessHistoryFormItem[];
  totalCount: number;
}
export interface GetHqProcessHistoryFormItem {
  hqProcessHistoryId: number | null;
  franchiseId: string | null;
  type: string;
  chargeId: number | null;
  typePk: number | null;
  createdAt: string;
  typeName: string;
  centerName: string;
  chargeName: string;
}

export interface PostHqProcessHistoryApiForm {
  /** 본부 처리 내역 등록 [요청] */
  hqProcessHistoryId: number | null;
  franchiseId: number | null;
  type: string;
  chargeId: number | null;
  typePk: number | null;
  createdAt: string;
}
export const defaultPostHqProcessHistoryApiForm: PostHqProcessHistoryApiForm = {
  hqProcessHistoryId: 0,
  franchiseId: null,
  type: '0',
  chargeId: 0,
  typePk: 0,
  createdAt: '',
};
