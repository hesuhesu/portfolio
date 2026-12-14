import dayjs from 'dayjs';

export interface GetIncentiveApiForm {
  /** 인센티브 검색 [요청] */
  franchiseId: number | null;
  fromDate: string; // 시작일
  toDate: string; // 종료일
  limit: number;
  pageNo: number;
  sortBy?: string | null;
  sortDir?: 'asc' | 'desc' | null;
}
export const defaultGetIncentiveApiForm: GetIncentiveApiForm = {
  franchiseId: null,
  fromDate: dayjs().startOf('month').format('YYYY-MM-DD'),
  toDate: dayjs().format('YYYY-MM-DD'),
  limit: 10,
  pageNo: 1,
  sortBy: null,
  sortDir: null,
};
export interface GetIncentiveForm {
  /** 인센티브 검색 [응답] */
  list: GetIncentiveFormItem[];
  totalCount: number;
}
export interface GetIncentiveFormItem {
  ordersId: number;
  franchiseId: number;
  centerName: string;
  ordersAt: string; // 날짜 문자열, 필요하면 Date로 변환 가능
  ordersItemId: number;
  productId: number;
  productName: string;
  platformName: string;
  newFranchisePrice: number;
  purchaseUnitPrice: number;
  quantity: number;
  purchaseTotalPrice: number;
  incentiveAmount: number;
}

export interface GetIncentiveTotalApiForm {
  /** 인센티브 금액 [요청] */
  franchiseId: number | null;
  fromDate: string; // 시작일
  toDate: string; // 종료일
  limit: number;
  pageNo: number;
}
export const GetIncentiveTotalApiForm: GetIncentiveTotalApiForm = {
  franchiseId: null,
  fromDate: dayjs().startOf('month').format('YYYY-MM-DD'),
  toDate: dayjs().format('YYYY-MM-DD'),
  limit: 10,
  pageNo: 1,
};
