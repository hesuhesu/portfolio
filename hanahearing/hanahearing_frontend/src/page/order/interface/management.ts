import dayjs from 'dayjs';

export interface GetOrdersFranchiseIdListApiForm {
  limit: number;
  pageNo: number;
  franchiseId: number | null;
  fromDate: string; // ISO 8601 형식의 날짜 문자열
  toDate: string; // ISO 8601 형식의 날짜 문자열
  keyword: string;
  orderCode: string;
  hearingAidInclude?: boolean;
  hearingAidExclude?: boolean;
  sortBy?: string | null;
  sortDir?: 'asc' | 'desc' | null;
}
export const defaultGetOrdersFranchiseIdListApiForm: GetOrdersFranchiseIdListApiForm =
  {
    limit: 10,
    pageNo: 1,
    franchiseId: null,
    fromDate: dayjs().subtract(6, 'month').format('YYYY-MM-DD'), // 6개월 전
    toDate: dayjs().format('YYYY-MM-DD'),
    keyword: '',
    orderCode: '',
    hearingAidInclude: true,
    hearingAidExclude: true,
    sortBy: null,
    sortDir: null,
  };

export interface GetOrdersFranchiseIdListForm {
  findOrdersDataList: {
    ordersId: number;
    orderCode: string;
    centerName: string;
    franchiseTel: string;
    createdAt: string; // ISO 8601 형식
    ordersAt: string; // 날짜 문자열 (YYYY-MM-DD)
    customerNames: string;
    managerName: string;
    status: string; // 상태 코드 (예: "1")
    ordersStatusDetail: string;
    index: number;
    orderProductSummary: string;
    checkedByName: string;
    purchaseTotalAmount: number;
    totalQuantity: number;
    // 제조사 주문 상태 카운트
    unviewedCount: number;
    processedCount: number;
    holdCount: number;
    canceledCount: number;
  }[];
  totalSize: number;
}

export interface GetOrdersFranchiseIdExcelDownloadApiForm {
  franchiseId: number | null;
  fromDate: string; // ISO 8601 형식의 날짜 문자열
  toDate: string; // ISO 8601 형식의 날짜 문자열
  keyword: string;
  orderCode: string;
  excel: boolean;
  limit: string;
  pageNo: string;
}
export const defaultGetOrdersFranchiseIdExcelDownloadApiForm: GetOrdersFranchiseIdExcelDownloadApiForm =
  {
    franchiseId: null,
    fromDate: dayjs().subtract(6, 'month').format('YYYY-MM-DD'), // 6개월 전
    toDate: dayjs().format('YYYY-MM-DD'),
    keyword: '',
    orderCode: '',
    excel: true,
    limit: '10',
    pageNo: '1',
  };
