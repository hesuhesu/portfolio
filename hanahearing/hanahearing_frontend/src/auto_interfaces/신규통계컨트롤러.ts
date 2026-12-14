import dayjs from 'dayjs';

/**
 * 가맹점 모니터링 공통 - 요청
 * GET /api/newStatistics/chart/hq-revenue, GET /api/newStatistics/chart/hq-revenue, GET /api/newStatistics/hq-monitoring
 */
export interface GetNewStatisticsCommonApiForm {
  startAt: string | null;
  endAt: string | null;
  profitSort: string;
  monitoringSort: string;
}
export const defaultGetNewStatisticsCommonApiForm: GetNewStatisticsCommonApiForm =
  {
    startAt: dayjs().subtract(3, 'month').format('YYYY-MM'),
    endAt: dayjs().format('YYYY-MM'),
    profitSort: 'Aa',
    monitoringSort: 'Aa',
  };

/**
 * 신규 통계 정보 목록 검색 - 요청
 * GET /api/newStatistics
 */
export interface GetNewStatisticsApiForm {
  limit?: number | null;
  pageNo?: number | null;
  franchiseId: number | null;
  startAt?: string;
  endAt?: string;
  /** 전체 목록 서버 정렬 */
  sortBy?: string | null;
  sortDir?: 'asc' | 'desc' | null;
}

export const defaultGetNewStatisticsApiForm: GetNewStatisticsApiForm = {
  limit: 10,
  pageNo: 1,
  franchiseId: -1,
  startAt: dayjs().subtract(3, 'month').format('YYYY-MM'),
  endAt: dayjs().format('YYYY-MM'),
  sortBy: null,
  sortDir: null,
};

/**
 * 신규 통계 정보 목록 검색 - 응답
 * GET /api/newStatistics
 */
export interface GetNewStatisticsForm {
  list: GetNewStatisticsFormList[];
  total: number;
}

/**
 * 신규 통계 정보 입력 - 요청
 * POST /api/newStatistics
 */
export interface PostNewStatisticsApiForm {
  franchiseId: number | null;
  baseAt: string | null;
  labor1?: number | null;
  labor2?: number | null;
  labor3?: number | null;
  labor4?: number | null;
  labor5?: number | null;
  incentive1?: number | null;
  incentive2?: number | null;
  incentive3?: number | null;
  incentive4?: number | null;
  incentive5?: number | null;
  rentExpense?: number | null;
  operatingExpense?: number | null;
  vehicleExpense?: number | null;
  employeeBenefitsExpense?: number | null;
  depreciationExpense?: number | null;
  franchiseManagementStaffCms?: number | null;
  supervisorCms?: number | null;
  anosOperatingCostCms?: number | null;
  etc?: number | null;
  adList?: PostNewStatisticsApiFormAdList[];
}

export const defaultPostNewStatisticsApiForm: PostNewStatisticsApiForm = {
  franchiseId: null,
  baseAt: '',
  labor1: null,
  labor2: null,
  labor3: null,
  labor4: null,
  labor5: null,
  incentive1: null,
  incentive2: null,
  incentive3: null,
  incentive4: null,
  incentive5: null,
  rentExpense: null,
  operatingExpense: null,
  vehicleExpense: null,
  employeeBenefitsExpense: null,
  depreciationExpense: null,
  franchiseManagementStaffCms: null,
  supervisorCms: null,
  anosOperatingCostCms: null,
  etc: null,
  adList: [],
};

/**
 * 신규 통계 상세 조회 - 요청
 * GET /api/newStatistics/{newStatisticsId}
 */
export interface GetNewStatisticsNewStatisticsIdApiForm {
  newStatisticsId: number | null;
}

export const defaultGetNewStatisticsNewStatisticsIdApiForm: GetNewStatisticsNewStatisticsIdApiForm =
  {
    newStatisticsId: null,
  };

/**
 * 신규 통계 상세 조회 - 응답
 * GET /api/newStatistics/{newStatisticsId}
 */
export interface GetNewStatisticsNewStatisticsIdForm {
  newStatisticsId: number;
  franchiseId: number;
  baseAt: string;
  purchaseTotal: number;
  saleTotal: number;
  royaltyTotal: number;
  labor1: number;
  labor2: number;
  labor3: number;
  labor4: number;
  labor5: number;
  incentive1: number;
  incentive2: number;
  incentive3: number;
  incentive4: number;
  incentive5: number;
  rentExpense: number;
  operatingExpense: number;
  vehicleExpense: number;
  employeeBenefitsExpense: number;
  depreciationExpense: number;
  etc: number;
  createdAt: string;
  updatedAt: string;
  adList: GetNewStatisticsNewStatisticsIdFormAdList[];
  totalExpense: number;
  totalIncentive: number;
  totalLabor: number;
}

/**
 * 신규 통계 정보 수정 - 요청
 * POST /api/newStatistics/{newStatisticsId}
 */
export interface PostNewStatisticsNewStatisticsIdApiForm {
  newStatisticsId: number | null;

  franchiseId: number | null;

  labor1: number | null;
  labor2: number | null;
  labor3: number | null;
  labor4: number | null;
  labor5: number | null;
  incentive1: number | null;
  incentive2: number | null;
  incentive3: number | null;
  incentive4: number | null;
  incentive5: number | null;
  rentExpense: number | null;
  operatingExpense: number | null;
  vehicleExpense: number | null;
  employeeBenefitsExpense: number | null;
  depreciationExpense: number | null;
  etc: number | null;
  franchiseManagementStaffCms?: number | null;
  supervisorCms?: number | null;
  anosOperatingCostCms?: number | null;
  adList: PostNewStatisticsNewStatisticsIdApiFormAdList[];
}

export const defaultPostNewStatisticsNewStatisticsIdApiForm: PostNewStatisticsNewStatisticsIdApiForm =
  {
    newStatisticsId: null,
    franchiseId: null,
    labor1: null,
    labor2: null,
    labor3: null,
    labor4: null,
    labor5: null,
    incentive1: null,
    incentive2: null,
    incentive3: null,
    incentive4: null,
    incentive5: null,
    rentExpense: null,
    operatingExpense: null,
    vehicleExpense: null,
    employeeBenefitsExpense: null,
    depreciationExpense: null,
    etc: null,
    franchiseManagementStaffCms: null,
    supervisorCms: null,
    anosOperatingCostCms: null,
    adList: [],
  };

/**
 * 신규 통계 삭제 - 요청
 * DELETE /api/newStatistics/{newStatisticsId}
 */
export interface DeleteNewStatisticsNewStatisticsIdApiForm {
  newStatisticsId: string | number;
}

export const defaultDeleteNewStatisticsNewStatisticsIdApiForm: DeleteNewStatisticsNewStatisticsIdApiForm =
  {
    newStatisticsId: '',
  };

/**
 * 신규 통계 비용 요약 조회 - 요청
 * GET /api/newStatistics/{newStatisticsId}/summary
 */
export interface GetNewStatisticsNewStatisticsIdSummaryApiForm {
  newStatisticsId: number | null;
}

export const defaultGetNewStatisticsNewStatisticsIdSummaryApiForm: GetNewStatisticsNewStatisticsIdSummaryApiForm =
  {
    newStatisticsId: null,
  };

/**
 * 신규 통계 비용 요약 조회 - 응답
 * GET /api/newStatistics/{newStatisticsId}/summary
 */
export interface GetNewStatisticsNewStatisticsIdSummaryForm {
  newStatisticsId: number;
  totalLabor: number;
  totalIncentive: number;
  rentExpense: number;
  operatingExpense: number;
  vehicleExpense: number;
  employeeBenefitsExpense: number;
  depreciationExpense: number;
  etc: number;
  adChannelList: GetNewStatisticsNewStatisticsIdSummaryFormAdChannelList[];
}

/**
 * 월별 광고비 추이 차트 - 요청
 * GET /api/newStatistics/chart/ad-monthly-trend
 */
export interface GetNewStatisticsChartAdMonthlyTrendApiForm {
  startAt: string | null;
  endAt: string | null;
}

export const defaultGetNewStatisticsChartAdMonthlyTrendApiForm: GetNewStatisticsChartAdMonthlyTrendApiForm =
  {
    startAt: '',
    endAt: '',
  };

/**
 * 월별 광고비 추이 차트 - 응답
 * GET /api/newStatistics/chart/ad-monthly-trend
 */
export interface GetNewStatisticsChartAdMonthlyTrendForm {
  baseAt: string;
  totalAmount: number;
}

/**
 * 플랫폼별 광고비 총액 차트 - 요청
 * GET /api/newStatistics/chart/ad-platform-total
 */
export interface GetNewStatisticsChartAdPlatformTotalApiForm {
  startAt: string | null;
  endAt: string | null;
}

export const defaultGetNewStatisticsChartAdPlatformTotalApiForm: GetNewStatisticsChartAdPlatformTotalApiForm =
  {
    startAt: '',
    endAt: '',
  };

/**
 * 플랫폼별 광고비 총액 차트 - 응답
 * GET /api/newStatistics/chart/ad-platform-total
 */
export interface GetNewStatisticsChartAdPlatformTotalForm {
  platformName: string;
  totalAmount: number;
}

/**
 * 센터별 비용 구조 비교 차트 - 요청
 * GET /api/newStatistics/chart/center-compare
 */
export interface GetNewStatisticsChartCenterCompareApiForm {
  startAt: string | null;
  endAt: string | null;
  limit?: string | null;
  pageNo?: string | null;
}

export const defaultGetNewStatisticsChartCenterCompareApiForm: GetNewStatisticsChartCenterCompareApiForm =
  {
    startAt: '',
    endAt: '',
    limit: '',
    pageNo: '',
  };

/**
 * 센터별 비용 구조 비교 차트 - 응답
 * GET /api/newStatistics/chart/center-compare
 */
export interface GetNewStatisticsChartCenterCompareForm {
  list: GetNewStatisticsChartCenterCompareFormList[];
  total: number;
}

/**
 * 센터별 비용 구조 상세 차트 - 요청
 * GET /api/newStatistics/chart/center-detail
 */
export interface GetNewStatisticsChartCenterDetailApiForm {
  startAt: string | null;
  endAt: string | null;
}

export const defaultGetNewStatisticsChartCenterDetailApiForm: GetNewStatisticsChartCenterDetailApiForm =
  {
    startAt: '',
    endAt: '',
  };

/**
 * 센터별 비용 구조 상세 차트 - 응답
 * GET /api/newStatistics/chart/center-detail
 */
export interface GetNewStatisticsChartCenterDetailForm {
  franchiseId: number;
  centerName: string;
  costRate: number;
  operatingRate: number;
  laborRate: number;
  adRate: number;
  rentRate: number;
  etcRate: number;
}

/**
 * 월별 비용 항목별 추이 차트 - 요청
 * GET /api/newStatistics/chart/cost-trend
 */
export interface GetNewStatisticsChartCostTrendApiForm {
  startAt: string | null;
  endAt: string | null;
}

export const defaultGetNewStatisticsChartCostTrendApiForm: GetNewStatisticsChartCostTrendApiForm =
  {
    startAt: '',
    endAt: '',
  };

/**
 * 월별 비용 항목별 추이 차트 - 응답
 * GET /api/newStatistics/chart/cost-trend
 */
export interface GetNewStatisticsChartCostTrendForm {
  baseAt: string;
  saleAmount: number;
  purchaseAmount: number;
  totalLabor: number;
  rentExpense: number;
  operatingExpense: number;
  vehicleExpense: number;
  employeeBenefitsExpense: number;
  depreciationExpense: number;
  adExpense: number;
  etc: number;
  purchaseRate: number;
  laborRate: number;
  rentRate: number;
  operatingRate: number;
  vehicleRate: number;
  welfareRate: number;
  depreciationRate: number;
  adRate: number;
  etcRate: number;
}

/**
 * 점포별 평균 순이익 비교 차트 - 요청
 * GET /api/newStatistics/chart/franchise-avg-net-profit
 */
export interface GetNewStatisticsChartFranchiseAvgNetProfitApiForm {
  startDate: string | null;
  endDate: string | null;
}

export const defaultGetNewStatisticsChartFranchiseAvgNetProfitApiForm: GetNewStatisticsChartFranchiseAvgNetProfitApiForm =
  {
    startDate: '',
    endDate: '',
  };

/**
 * 점포별 평균 순이익 비교 차트 - 응답
 * GET /api/newStatistics/chart/franchise-avg-net-profit
 */
export interface GetNewStatisticsChartFranchiseAvgNetProfitForm {
  franchiseId: number;
  centerName: string;
  avgSales: number;
  avgNetProfit: number;
}

/**
 * 점포별 평균 매출 비교 차트 - 요청
 * GET /api/newStatistics/chart/franchise-avg-sales
 */
export interface GetNewStatisticsChartFranchiseAvgSalesApiForm {
  startDate: string | null;
  endDate: string | null;
}

export const defaultGetNewStatisticsChartFranchiseAvgSalesApiForm: GetNewStatisticsChartFranchiseAvgSalesApiForm =
  {
    startDate: '',
    endDate: '',
  };

/**
 * 점포별 평균 매출 비교 차트 - 응답
 * GET /api/newStatistics/chart/franchise-avg-sales
 */
export interface GetNewStatisticsChartFranchiseAvgSalesForm {
  franchiseId: number;
  centerName: string;
  avgSales: number;
  avgNetProfit: number;
}

/**
 * 가맹점별 본사 수익 차트 - 요청
 * GET /api/newStatistics/chart/hq-revenue
 */
export interface GetNewStatisticsChartHqRevenueApiForm {
  startAt: string | null;
  endAt: string | null;
}

export const defaultGetNewStatisticsChartHqRevenueApiForm: GetNewStatisticsChartHqRevenueApiForm =
  {
    startAt: '',
    endAt: '',
  };

/**
 * 가맹점별 본사 수익 차트 - 응답
 * GET /api/newStatistics/chart/hq-revenue
 */
export interface GetNewStatisticsChartHqRevenueForm {
  franchiseId: number;
  centerName: string;
  logisticsMargin: number;
  royalty: number;
  hqOperatingProfit: number;
  totalSales: number;
}

/**
 * 손익분석 요약 - 요청
 * GET /api/newStatistics/chart/profit-loss/summary
 */
export interface GetNewStatisticsChartProfitLossSummaryApiForm {
  startAt: string | null;
  endAt: string | null;
}

export const defaultGetNewStatisticsChartProfitLossSummaryApiForm: GetNewStatisticsChartProfitLossSummaryApiForm =
  {
    startAt: '',
    endAt: '',
  };

/**
 * 손익분석 요약 - 응답
 * GET /api/newStatistics/chart/profit-loss/summary
 */
export interface GetNewStatisticsChartProfitLossSummaryForm {
  totalSaleAmount: number;
  totalCost: number;
  netProfit: number;
  profitRate: number;
}

/**
 * 손익분석 월별 추이 차트 - 요청
 * GET /api/newStatistics/chart/profit-loss/trend
 */
export interface GetNewStatisticsChartProfitLossTrendApiForm {
  startAt: string | null;
  endAt: string | null;
}

export const defaultGetNewStatisticsChartProfitLossTrendApiForm: GetNewStatisticsChartProfitLossTrendApiForm =
  {
    startAt: '',
    endAt: '',
  };

/**
 * 손익분석 월별 추이 차트 - 응답
 * GET /api/newStatistics/chart/profit-loss/trend
 */
export interface GetNewStatisticsChartProfitLossTrendForm {
  baseAt: string;
  saleAmount: number;
  purchaseAmount: number;
  totalCost: number;
  grossProfit: number;
  operatingExpense: number;
  netProfit: number;
}

/**
 * 가맹점별 본사 납품 모니터링 - 요청
 * GET /api/newStatistics/hq-monitoring
 */
export interface GetNewStatisticsHqMonitoringApiForm {
  startAt: string | null;
  endAt: string | null;
  monitoringSort: string;
}

export const defaultGetNewStatisticsHqMonitoringApiForm: GetNewStatisticsHqMonitoringApiForm =
  {
    startAt: '',
    endAt: '',
    monitoringSort: 'Aa',
  };

/**
 * 가맹점별 본사 납품 모니터링 - 응답
 * GET /api/newStatistics/hq-monitoring
 */
export interface GetNewStatisticsHqMonitoringForm {
  list: GetNewStatisticsHqMonitoringFormList[];
  totalCount: number;
}

/**
 * 가맹점별 본사 영업이익 목록 - 요청
 * GET /api/newStatistics/hq-profit
 */
export interface GetNewStatisticsHqProfitApiForm {
  startAt: string | null;
  endAt: string | null;
  profitSort: string;
}

export const defaultGetNewStatisticsHqProfitApiForm: GetNewStatisticsHqProfitApiForm =
  {
    startAt: '',
    endAt: '',
    profitSort: 'Aa',
  };

/**
 * 가맹점별 본사 영업이익 목록 - 응답
 * GET /api/newStatistics/hq-profit
 */
export interface GetNewStatisticsHqProfitForm {
  list: GetNewStatisticsHqProfitFormList[];
  totalCount: number;
}

export interface GetNewStatisticsChartCenterCompareFormList {
  franchiseId: number;
  centerName: string;
  avgPurchaseRate: number;
  avgAdRate: number;
}

export interface GetNewStatisticsFormList {
  newStatisticsId: number;
  franchiseId: number;
  franchiseName: string;
  baseAt: string;
  saleAmount: number;
  purchaseAmount: number;
  profitAmount: number;
}

export interface GetNewStatisticsHqMonitoringFormList {
  franchiseId: number;
  franchiseName: string;
  customerSales: number;
  hqDeliveryAmount: number;
  hqPurchaseRate: number;
  asp: number;
  hqDeliveryQty: number;
  customerSaleQty: number;
  hqDeliveryRate: number;
  monitoringRank: number;
  status: string;
}

export interface GetNewStatisticsHqProfitFormList {
  franchiseId: number;
  franchiseName: string;
  hqDeliveryAmount: number;
  manufacturerPurchaseAmount: number;
  logisticsMargin: number;
  marginRate: number;
  royalty: number;
  royaltyAccept: boolean;
  totalHqProfit: number;
  contributionRank: number;
}

export interface GetNewStatisticsNewStatisticsIdFormAdList {
  newStatisticsAdId: number;
  newStatisticsId: number;
  newStatisticsChannelId: number;
  channelName: string;
  totalAdPrice: number;
  createdAt: string;
  updatedAt: string;
  subList: GetNewStatisticsNewStatisticsIdFormAdListSubList[];
}

export interface GetNewStatisticsNewStatisticsIdFormAdListSubList {
  newStatisticsAdSubId: number;
  newStatisticsAdId: number;
  newStatisticsPlatformId: number;
  platformName: string;
  channelName: string;
  price: number;
  createdAt: string;
  updatedAt: string;
}

export interface GetNewStatisticsNewStatisticsIdSummaryFormAdChannelList {
  channelId: number;
  channelName: string;
  totalPrice: number;
  platformList: GetNewStatisticsNewStatisticsIdSummaryFormAdChannelListPlatformList[];
}

export interface GetNewStatisticsNewStatisticsIdSummaryFormAdChannelListPlatformList {
  platformId: number;
  platformName: string;
  price: number;
}

export interface PostNewStatisticsApiFormAdList {
  newStatisticsChannelId: number | null;
  subList?: PostNewStatisticsApiFormAdListSubList[];
}

export interface PostNewStatisticsApiFormAdListSubList {
  newStatisticsPlatformId: number | null;
  price: number | null;
}

export interface PostNewStatisticsNewStatisticsIdApiFormAdList {
  newStatisticsChannelId: number | null;
  subList?: PostNewStatisticsNewStatisticsIdApiFormAdListSubList[];
}

export interface PostNewStatisticsNewStatisticsIdApiFormAdListSubList {
  newStatisticsPlatformId: number | null;
  price: number | null;
}

/**
 * 신규 통계 엑셀 업로드 - 요청
 * POST /api/newStatistics/excel
 */
export interface PostNewStatisticsExcelApiForm {
  file: File | null;
}

export const defaultPostNewStatisticsExcelApiForm: PostNewStatisticsExcelApiForm =
  {
    file: null,
  };

/**
 * 신규 통계 엑셀 다운로드 - 요청
 * GET /api/newStatistics/excel/download
 */
export interface GetNewStatisticsExcelDownloadApiForm {
  startAt: string | null;
  endAt: string | null;
  franchiseId: number | null;
}

export const defaultGetNewStatisticsExcelDownloadApiForm: GetNewStatisticsExcelDownloadApiForm =
  {
    startAt: '',
    endAt: '',
    franchiseId: -1,
  };

/**
 * 신규 통계 엑셀 다운로드 - 응답
 * GET /api/newStatistics/excel/download
 */
export interface GetNewStatisticsExcelDownloadForm {}

/**
 * 신규 통계 엑셀 템플릿 다운로드 - 요청
 * GET /api/newStatistics/excel/template
 */
export interface GetNewStatisticsExcelTemplateApiForm {}

/**
 * 신규 통계 엑셀 템플릿 다운로드 - 응답
 * GET /api/newStatistics/excel/template
 */
export interface GetNewStatisticsExcelTemplateForm {}

/**
 * 손익분석 차트 - 요청
 * GET /api/newStatistics/chart/profit-analysis
 */
export interface GetNewStatisticsChartProfitAnalysisApiForm {
  division: string | null;
  periodType: string | null;
  startAt: string | null;
  endAt: string | null;
}

export const defaultGetNewStatisticsChartProfitAnalysisApiForm: GetNewStatisticsChartProfitAnalysisApiForm =
  {
    division: 'a',
    periodType: 'monthly',
    startAt: dayjs().subtract(3, 'month').format('YYYY-MM'),
    endAt: dayjs().format('YYYY-MM'),
  };

/**
 * 손익분석 차트 - 응답
 * GET /api/newStatistics/chart/profit-analysis
 */
export interface GetNewStatisticsChartProfitAnalysisForm {
  period: string;
  totalSales: number;
  totalCost: number;
  netProfit: number;
  profitRate: number;
  grossProfit: number;
  sgaExpense: number;
}
