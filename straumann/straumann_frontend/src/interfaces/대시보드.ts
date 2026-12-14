/**
 * 현재 잔액 - 요청
 * GET /api/dashboard/balance
 */
export interface GetDashboardBalanceApiForm {}

/**
 * 현재 잔액 - 응답
 * GET /api/dashboard/balance
 */
export interface GetDashboardBalanceForm {
  balanceAmount: number;
}

/**
 * 최근 거래 내역 - 요청
 * GET /api/dashboard/transaction
 */
export interface GetDashboardTransactionApiForm {}

/**
 * 최근 거래 내역 - 응답
 * GET /api/dashboard/transaction
 */
export interface GetDashboardTransactionForm {
  contractDate: string;
  code: string;
  name: string;
  description: string;
  orderQuantity: number;
  netPrice: number;
  netValue: number;
}

/**
 * 제품별 월매출 - 요청
 * GET /api/dashboard/month/material
 */
export interface GetDashboardMonthMaterialApiForm {}

/**
 * 제품별 월매출 - 응답
 * GET /api/dashboard/month/material
 */
export interface GetDashboardMonthMaterialForm {
  description: string;
  totalOrderPrice: number;
}

/**
 * 연도별 주문금액 - 요청
 * GET /api/dashboard/order
 */
export interface GetDashboardOrderApiForm {}

/**
 * 연도별 주문금액 - 응답
 * GET /api/dashboard/order
 */
export interface GetDashboardOrderForm {
  orderAmount: number;
}

/**
 * 연도별 입금금액 - 요청
 * GET /api/dashboard/payment
 */
export interface GetDashboardPaymentApiForm {}

/**
 * 연도별 입금금액 - 응답
 * GET /api/dashboard/payment
 */
export interface GetDashboardPaymentForm {
  paymentAmount: number;
}

/**
 * 최근 1년 이내 자주구매한 제품 Top10 - 요청
 * GET /api/dashboard/purchase
 */
export interface GetDashboardPurchaseApiForm {}

/**
 * 최근 1년 이내 자주구매한 제품 Top10 - 응답
 * GET /api/dashboard/purchase
 */
export interface GetDashboardPurchaseForm {
  description: string;
  netPrice: number;
  totalOrderQuantity: number;
}

/**
 * 거래처 매출 순위 - 요청
 * GET /api/dashboard/vendor/sales
 */
export interface GetDashboardVendorSalesApiForm {}

/**
 * 거래처 매출 순위 - 응답
 * GET /api/dashboard/vendor/sales
 */
export interface GetDashboardVendorSalesForm {
  code: string;
  name: string;
  totalOrderPrice: number;
}

/**
 * 계약 목록 조회 - 요청
 * GET /api/dashboard/contract
 */
export interface GetDashboardContractApiForm {}

/**
 * 계약 목록 조회 - 응답
 * GET /api/dashboard/contract
 */
export interface GetDashboardContractForm {
  transactionDate: string;
  vendorName: string;
  contractDate: string;
  contractAmount: number;
  usedAmount: number;
  personInChargeName: string;
}

/**
 * 배너 조회[대시보드용] - 요청
 * GET /api/dashboard/banner
 */
export interface GetDashboardBannerApiForm {}

/**
 * 배너 조회[대시보드용] - 응답
 * GET /api/dashboard/banner
 */
export interface GetDashboardBannerForm {
  bannerId: number;
  isUse: boolean;
  connectAddress: string;
  originalFileName: string;
  url: string;
}
