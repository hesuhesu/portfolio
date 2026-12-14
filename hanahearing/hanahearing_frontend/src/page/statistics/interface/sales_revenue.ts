import dayjs from 'dayjs';

export interface GetStatTurnoverApiForm {
  /** 매출입 통계 가맹점 별 매출입 현황 목록 조회 [요청] */
  limit: number;
  pageNo: number;
  franchiseId: number | null;
  startDate: string;
  endDate: string;
  sortBy?: string | null;
  sortDir?: 'asc' | 'desc' | null;
}
export const defaultGetStatTurnoverApiForm: GetStatTurnoverApiForm = {
  limit: 10,
  pageNo: 1,
  franchiseId: null,
  startDate: dayjs().subtract(6, 'month').startOf('month').format('YYYY-MM'),
  endDate: dayjs().endOf('month').format('YYYY-MM'),
};

export interface GetStatTurnoverFormItem {
  month: string; // "YYYY-MM"
  franchiseId: string;
  franchiseName: string;
  saleAmount: number;
  purchaseAmount: number;
  profitAmount: number;
  profitRate: number;
}
export interface GetStatTurnoverForm {
  /** 매출입 통계 가맹점 별 매출입 현황 목록 조회 [응답] */
  dataList: GetStatTurnoverFormItem[];
  totalSale: number;
  totalPurchase: number;
  totalProfit: number;
  averageProfitRate: number;
  total: number;
}

export interface GetStatTurnoverMergedApiForm {
  /** 매출입 통계 가맹점 별 매출입 현황 월별 상세 내역 조회(통합보기) [요청] */
  limit: number;
  pageNo: number;
  franchiseId: number | null;
  startAt: string;
  endAt: string;
  hearingAidInclude?: boolean;
  hearingAidExclude?: boolean;
  repair?: boolean;
  sortBy?: string | null;
  sortDir?: 'asc' | 'desc' | null;
}
export const defaultGetStatTurnoverMergedApiForm: GetStatTurnoverMergedApiForm =
  {
    limit: 10,
    pageNo: 1,
    franchiseId: null,
    startAt: dayjs().subtract(1, 'year').startOf('month').format('YYYY-MM'),
    endAt: dayjs().endOf('month').format('YYYY-MM'),
    hearingAidInclude: true,
    hearingAidExclude: true,
    repair: false,
  };
export interface GetStatTurnoverMergedFormItem {
  salesPurchaseHistoryId: number;
  occurredAt: string; // YYYY-MM-DD 형식 날짜
  type: number; // 거래 구분 코드 (0,1,...)
  details: string; // 상세 설명 (판매, 수리, T, 매입종류 등)
  content: string; // 내용
  totalAmount: number; // 금액
  typeName: string; // 타입명
  typeCode: string; // 타입코드
  paymentStatus: string; // 결제구분
}
export interface GetStatTurnoverMergedForm {
  /** 매출입 통계 가맹점 별 매출입 현황 월별 상세 내역 조회(통합보기) [응답] */
  dataList: GetStatTurnoverMergedFormItem[];
  total: number;
  totalPurchaseAmount: number;
  totalSaleAmount: number;
}

export interface GetStatTurnoverDualApiForm {
  /** 매출입 통계 가맹점 별 매출입 현황 월별 상세 내역 조회(분리보기) [요청] */
  limit: number;
  pageNoSale: number; // 매출 목록 페이지
  pageNoPurchase: number; // 매입 목록 페이지
  franchiseId: number | null;
  startAt: string;
  endAt: string;
  hearingAidInclude?: boolean;
  hearingAidExclude?: boolean;
  repair?: boolean;
  sortBy?: string | null;
  sortDir?: 'asc' | 'desc' | null;
}
export const defaultGetStatTurnoverDualApiForm: GetStatTurnoverDualApiForm = {
  limit: 10,
  pageNoSale: 1,
  pageNoPurchase: 1,
  franchiseId: null,
  startAt: dayjs().subtract(1, 'year').startOf('month').format('YYYY-MM'),
  endAt: dayjs().endOf('month').format('YYYY-MM'),
  hearingAidInclude: true,
  hearingAidExclude: true,
  repair: false,
};
export interface GetStatTurnoverDualFormItem {
  salesPurchaseHistoryId: number;
  occurredAt: string; // YYYY-MM-DD 형식
  type: number; // 구분 코드 (0, 1, ...)
  details: string; // 상세 설명
  content: string; // 내용
  paymentStatus: string; // 내용
  totalAmount: number; // 금액
  typeName: string; // 타입명
  typeCode: string; // 타입코드
}
export interface GetStatTurnoverDualForm {
  /** 매출입 통계 가맹점 별 매출입 현황 월별 상세 내역 조회(분리보기) [응답] */
  dataPurchaseList: GetStatTurnoverDualFormItem[];
  totalPurchase: number;
  totalPurchaseAmount: number;

  dataSaleList: GetStatTurnoverDualFormItem[];
  totalSale: number;
  totalSaleAmount: number;
}

export interface GetStatTurnoverChartApiForm {
  /** 매출입 통계 가맹점 별 매출입 현황 목록 차트 조회 [요청] */
  limit: number;
  pageNo: number;
  franchiseId: number | null;
  startDate: string;
  endDate: string;
}
export const defaultGetStatTurnoverChartApiForm: GetStatTurnoverChartApiForm = {
  limit: 10,
  pageNo: 1,
  franchiseId: null,
  startDate: dayjs().subtract(6, 'month').startOf('month').format('YYYY-MM'),
  endDate: dayjs().endOf('month').format('YYYY-MM'),
};
export interface GetStatTurnoverChartForm {
  /** 매출입 통계 가맹점 별 매출입 현황 목록 차트 조회 [응답] */
  month: string; // "YYYY-MM"
  franchiseId: string;
  franchiseName: string;
  saleAmount: number;
  purchaseAmount: number;
  profitAmount: number;
  profitRate: number;
}

export interface GetStatProfitApiForm {
  /** 매출입 통계 가맹점 별 손익 조회 [요청] */
  limit: number;
  pageNo: number;
  startDate: string;
  endDate: string;
  sort: number;
  sortBy?: string | null;
  sortDir?: 'asc' | 'desc' | null;
}
export const defaultGetStatProfitApiForm: GetStatProfitApiForm = {
  limit: 10,
  pageNo: 1,
  startDate: dayjs().subtract(6, 'month').format('YYYY-MM-DD'),
  endDate: dayjs().format('YYYY-MM-DD'),
  sort: 0,
  sortBy: null,
  sortDir: null,
};
export interface GetStatProfitFormItem {
  franchiseId: string;
  franchiseName: string;
  saleAmount: number;
  purchaseAmount: number;
  profitAmount: number;
  profitRate: number;
}
export interface GetStatProfitForm {
  /** 매출입 통계 가맹점 별 손익 조회 [응답] */
  dataList: GetStatProfitFormItem[];
  totalSale: number;
  totalPurchase: number;
  totalProfit: number;
  averageProfitRate: number;
  total?: number;
}

export interface GetStatProfitChartApiForm {
  /** 매출입 통계 가맹점 별 손익 차트 조회 [요청] */
  limit: number;
  pageNo: number;
  startDate: string;
  endDate: string;
  sort: number;
}
export const defaultGetStatProfitChartApiForm: GetStatProfitChartApiForm = {
  limit: 10,
  pageNo: 1,
  startDate: dayjs().subtract(6, 'month').format('YYYY-MM-DD'),
  endDate: dayjs().format('YYYY-MM-DD'),
  sort: 0,
};
export interface GetStatProfitChartForm {
  /** 매출입 통계 가맹점 별 손익 차트 조회 [응답] */
  franchiseId: string;
  franchiseName: string;
  saleAmount: number;
  purchaseAmount: number;
  profitAmount: number;
  profitRate: number;
}

export interface GetStatMarginManufacturerApiForm {
  /** 매출입 통계 상품 제조사 별 마진율 조회 [요청] */
  limit: number;
  pageNo: number;
  franchiseId: number | null;
  manufacturerId: number | null;
  startDate: string;
  endDate: string;
  sort: number;
  sortBy?: string | null;
  sortDir?: 'asc' | 'desc' | null;
}
export const defaultGetStatMarginManufacturerApiForm: GetStatMarginManufacturerApiForm =
  {
    limit: 10,
    pageNo: 1,
    franchiseId: null,
    manufacturerId: null,
    startDate: dayjs().subtract(6, 'month').format('YYYY-MM-DD'),
    endDate: dayjs().format('YYYY-MM-DD'),
    sort: 0,
    sortBy: null,
    sortDir: null,
  };
export interface GetStatMarginManufacturerFormItem {
  productId: number;
  productName: string;
  originalPrice: number;
  saleCount: number;
  saleAmount: number;
  marginAmount: number;
  marginRate: number;
}
export interface GetStatMarginManufacturerForm {
  /** 매출입 통계 상품 제조사 별 마진율 조회 [응답] */
  dataList: GetStatMarginManufacturerFormItem[];
  totalSaleCount: number;
  totalOriginalPrice: number;
  totalSaleAmount: number;
  totalMarginAmount: number;
  averageMarginRate: number;
  total: number;
}

export interface GetStatMarginManufacturerChartApiForm {
  /** 매출입 통계 상품 제조사 별 마진율 차트 조회 [요청] */
  limit: number;
  pageNo: number;
  franchiseId: number | null;
  manufacturerId: number | null;
  startDate: string;
  endDate: string;
  sort: number;
}
export const defaultGetStatMarginManufacturerChartApiForm: GetStatMarginManufacturerChartApiForm =
  {
    limit: 10,
    pageNo: 1,
    franchiseId: null,
    manufacturerId: null,
    startDate: dayjs()
      .subtract(6, 'month')
      .startOf('month')
      .format('YYYY-MM-DD'),
    endDate: dayjs().endOf('month').format('YYYY-MM-DD'),
    sort: 0,
  };
export interface GetStatMarginManufacturerChartForm {
  /** 매출입 통계 상품 제조사 별 마진율 차트 조회 [응답] */
  productId: number;
  productName: string;
  originalPrice: number;
  saleCount: number;
  saleAmount: number;
  marginRate: number;
  marginAmount: number;
}

export interface GetStatMarginFranchiseApiForm {
  /** 매출입 통계 상품 가맹점 별 마진율 조회 [요청] */
  limit: number;
  pageNo: number;
  franchiseId: number | null;
  startDate: string;
  endDate: string;
  sort: number;
  sortBy?: string | null;
  sortDir?: 'asc' | 'desc' | null;
}
export const defaultGetStatMarginFranchiseApiForm: GetStatMarginFranchiseApiForm =
  {
    limit: 10,
    pageNo: 1,
    franchiseId: null,
    startDate: dayjs()
      .subtract(6, 'month')
      .startOf('month')
      .format('YYYY-MM-DD'),
    endDate: dayjs().endOf('month').format('YYYY-MM-DD'),
    sort: 0,
    sortBy: null,
    sortDir: null,
  };
export interface GetStatMarginFranchiseFormItem {
  productId: number;
  productName: string;
  originalPrice: number;
  saleCount: number;
  saleAmount: number;
  marginAmount: number;
  marginRate: number;
}
export interface GetStatMarginFranchiseForm {
  /** 매출입 통계 상품 가맹점 별 마진율 조회 [응답] */
  dataList: GetStatMarginFranchiseFormItem[];
  totalSaleCount: number;
  totalOriginalPrice: number;
  totalSaleAmount: number;
  totalMarginAmount: number;
  averageMarginRate: number;
  total: number;
}

export interface GetStatMarginFranchiseChartApiForm {
  /** 매출입 통계 상품 가맹점 별 마진율 차트 조회 [요청] */
  limit: number;
  pageNo: number;
  franchiseId: number | null;
  startDate: string;
  endDate: string;
  sort: number;
}
export const defaultGetStatMarginFranchiseChartApiForm: GetStatMarginFranchiseChartApiForm =
  {
    limit: 10,
    pageNo: 1,
    franchiseId: null,
    startDate: dayjs().subtract(6, 'month').startOf('month').format('YYYY-MM'),
    endDate: dayjs().endOf('month').format('YYYY-MM'),
    sort: 0,
  };
export interface GetStatMarginFranchiseChartForm {
  /** 매출입 통계 상품 가맹점 별 마진율 차트 조회 [응답] */
  productId: number;
  productName: string;
  originalPrice: number;
  saleCount: number;
  saleAmount: number;
  marginRate: number;
  marginAmount: number;
}
