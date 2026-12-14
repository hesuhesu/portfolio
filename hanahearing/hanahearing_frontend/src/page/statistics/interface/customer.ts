import dayjs from 'dayjs';

export interface GetStatCustomerTaskFranchiseChartApiForm {
  /** 고객 통계 업무 현황 가맹점별 차트 조회 [요청] */
  startDate: string;
  endDate: string;
  sort: number;
}
export const defaultGetStatCustomerTaskFranchiseChartApiForm: GetStatCustomerTaskFranchiseChartApiForm =
  {
    startDate: dayjs().subtract(6, 'month').format('YYYY-MM-DD'),
    endDate: dayjs().format('YYYY-MM-DD'),
    sort: 0,
  };
export interface GetStatCustomerTaskFranchiseChartForm {
  /** 고객 통계 업무 현황 가맹점별 차트 조회 [응답] */
  dataList: GetStatCustomerTaskFranchiseChartFormItem[];
}
export interface GetStatCustomerTaskFranchiseChartFormItem {
  franchiseId: string;
  franchiseName: string;
  reserveCount: number;
  saleCount: number;
  repairCount: number;
  experienceCount: number;
}

export interface GetStatCustomerTaskDailyChartApiForm {
  /** 고객 통계 업무 현황 일별 차트 조회 [요청] */
  franchiseId: number | null;
  startDate: string;
  endDate: string;
  sort: number;
}
export const defaultGetStatCustomerTaskDailyChartApiForm: GetStatCustomerTaskDailyChartApiForm =
  {
    franchiseId: null,
    startDate: dayjs().subtract(6, 'month').format('YYYY-MM-DD'),
    endDate: dayjs().format('YYYY-MM-DD'),
    sort: 0,
  };
export interface GetStatCustomerTaskDailyChartForm {
  /** 고객 통계 업무 현황 일별 차트 조회 [응답] */
  dataList: GetStatCustomerTaskDailyChartFormItem[];
}
export interface GetStatCustomerTaskDailyChartFormItem {
  date: string; // 날짜 (YYYY-MM-DD 형태 예상)
  reserveCount: number;
  saleCount: number;
  repairCount: number;
  experienceCount: number;
}

export interface GetStatCustomerRegisterChartApiForm {
  /** 고객 통계 등록 현황 차트 조회 [요청] */
  startDate: string;
  endDate: string;
  sort: number;
}
export const defaultGetStatCustomerRegisterChartApiForm: GetStatCustomerRegisterChartApiForm =
  {
    startDate: dayjs().subtract(6, 'month').format('YYYY-MM-DD'),
    endDate: dayjs().format('YYYY-MM-DD'),
    sort: 0,
  };
export interface GetStatCustomerRegisterChartForm {
  /** 고객 통계 등록 현황 차트 조회 [응답] */
  dataList: GetStatCustomerRegisterChartFormItem[];
}
export interface GetStatCustomerRegisterChartFormItem {
  franchiseId: number;
  franchiseName: string;
  amount: number;
}
