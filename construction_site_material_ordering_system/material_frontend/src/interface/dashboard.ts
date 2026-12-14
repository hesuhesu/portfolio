// 이용 현황 통계 (이용중인 건설사, 회원 수, 개설 현장 수, 신규피드백, 승인 대기 중인 건설사) - 시스템 관리자만 이용가능 [응답]
export interface GetAdminDashboardUsageForm {
  usageCompanyCount: number;
  activeSiteCount: number;
  waitingInquiryCount: number;
  yesterdayWaitingInquiryCount: number;
  waitingCompanyCount: number;
  yesterdayWaitingCompanyCount: number;
  usageMemberCount: number;
}

// 오늘 누적 요청 현황 [응답]
export interface GetAdminDashboardTotalRequestForm {
  yesterdayTotalRequest: number;
  todayTotalRequest: number;
}

// 지급 완료 금액 현황 [응답]
export interface GetAdminDashboardTotalPaymentForm {
  todayTotalPaymentAmount: number;
  yesterdayTotalPaymentAmount: number;
}

// 년도별 회원 현황 월 그래프 조회 [응답]
export interface GetAdminDashboardMemberYearForm {
  targetYear: number;
  targetMonth: number;
  totalMemberCount: number;
  activeMemberCount: number;
}

// 년도별 발주 금액, 발주 건수 월 그래프 조회 [응답]
export interface GetAdminDashboardMaterialYearForm {
  targetYear: number;
  targetMonth: number;
  totalPaymentAmount: number;
  totalRequestCount: number;
}

/** 여기부터 관리자(level 2,3) 영역 */

// 오늘 누적 요청 현황 [응답]
export interface GetManagerDashboardTotalRequestSiteIdForm {
  yesterdayTotalRequest: number;
  todayTotalRequest: number;
}

// 지급 완료 금액 현황 [응답]
export interface GetManagerDashboardTotalPaymentSiteIdForm {
  todayTotalPaymentAmount: number;
  yesterdayTotalPaymentAmount: number;
}

// 중복 요청 현황 [응답]
export interface GetManagerDashboardOverlapSiteIdForm {
  todayOverlapRequestCount: number;
  yesterdayOverlapRequestCount: number;
  todayOverlapRequestAmount: number;
  yesterdayOverlapRequestAmount: number;
}

// 멤버 현황 조회 - CEO, 관리자 용 [응답]
export interface GetManagerDashboardMemberSiteIdForm {
  level3UserCount: number;
  level4UserCount: number;
  level5UserCount: number;
  teamCount: number;
  waitingCount: number;
  returnedCount: number;
}

// 년도별 발주 금액, 발주 건수 월 그래프 조회 [응답]
export interface GetManagerDashboardMaterialYearSiteIdForm {
  targetYear: number;
  targetMonth: number;
  totalPaymentAmount: number;
  totalRequestCount: number;
}

// 자재 요청 현황 조회 - CEO, 관리자 용 [응답]
export interface GetManagerDashboardMaterialRequestOverviewSiteIdForm {
  materialRequestCount: number;
  purchaseRequestCount: number;
  returnedCount: number;
  paymentCount: number;
  orderedCount: number;
  cancelCount: number;
}

// 과지급 품목, 금액 현황 [응답]
export interface GetManagerDashboardMaterialOverPaymentSiteIdForm {
  todayOverPaymentCount: number;
  yesterdayPaymentCount: number;
  todayOverPaymentAmount: number;
  yesterdayOverPaymentAmount: number;
}

// 과지급 카테고리 그래프 조회 [응답]
export interface GetManagerDashboardMaterialOverPaymentCategorySiteIdForm {
  category1: string;
  totalPaymentCount: number;
  totalInitialQty: number;
}

// 자재 금액 합계 [응답]
export interface GetManagerDashboardMaterialDataTotalPriceSiteIdForm {
  todayMaterialDataPrice: number;
  yesterdayMaterialDataPrice: number;
}
