import dayjs from 'dayjs';

export interface GetRepairFranchiseIdListApiForm {
  limit: number;
  pageNo: number;
  franchiseId: number | null;
  startDate: string; // ISO 8601 형식의 날짜 문자열
  endDate: string; // ISO 8601 형식의 날짜 문자열
  keyword: string;
  repairType: string;
  hearingAidInclude?: boolean;
  hearingAidExclude?: boolean;
  sortBy?: string | null;
  sortDir?: 'asc' | 'desc' | null;
}
export const defaulGetRepairFranchiseIdListApiForm: GetRepairFranchiseIdListApiForm =
  {
    limit: 10,
    pageNo: 1,
    franchiseId: null,
    startDate: dayjs().subtract(6, 'month').format('YYYY-MM-DD'), // 6개월 전
    endDate: dayjs().format('YYYY-MM-DD'),
    keyword: '',
    repairType: '',
    hearingAidInclude: true,
    hearingAidExclude: true,
    sortBy: null,
    sortDir: null,
  };

export interface GetRepairFranchiseIdListForm {
  itemList: {
    repairId: number;
    repairDate: string; // 날짜 문자열 (YYYY-MM-DD)
    hearingAidInfoId: number;
    productName: string;
    customerId: number;
    customerName: string;
    franchiseId: number;
    franchiseName: string;
    repairPrice: string;
    repairStatus: string;
    repairStatusName: string;
    delivered: boolean;
    count: number;
  }[];
  total: number;
}
