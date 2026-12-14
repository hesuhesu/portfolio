import dayjs from 'dayjs';

const now = dayjs();
const year = now.year();
const isFirstHalf = now.month() + 1 <= 6; // month()는 0부터 시작하므로 +1 필요

// 고객 업로드 미배핑 고객 검색 [요청]
export interface GetCustomerUploadUnmappedListApiForm {
  franchiseId: number | null;
  fromDate: string;
  toDate: string;
  pageNo: number;
  limit: number;
  sortBy?: string | null;
  sortDir?: 'asc' | 'desc' | null;
}
export const defaultGetCustomerUploadUnmappedListApiForm: GetCustomerUploadUnmappedListApiForm =
  {
    franchiseId: null,
    fromDate: isFirstHalf
      ? dayjs(`${year}-01-01`).format('YYYY-MM-DD')
      : dayjs(`${year}-07-01`).format('YYYY-MM-DD'),
    toDate: isFirstHalf
      ? dayjs(`${year}-06-30`).format('YYYY-MM-DD')
      : dayjs(`${year}-12-31`).format('YYYY-MM-DD'),
    pageNo: 1,
    limit: 10,
    sortBy: null,
    sortDir: null,
  };

// 고객 업로드 미배핑 고객 검색 [응답]
export interface GetCustomerUploadUnmappedListForm {
  list: GetCustomerUploadUnmappedListFormList[];
  totalCount: number;
}
export interface GetCustomerUploadUnmappedListFormList {
  unmappedHearingAidId: number;
  customerName: string;
  franchiseId: number;
  modelName: string;
  occurredAt: string;
  earSide: string;
}
