import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';

/**
 * 현재 잔액
 * GET /api/dashboard/balance
 */
export async function getDashboardBalanceApi(
  data?: GetDashboardBalanceApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {};

    return await baseApi.get(`/api/dashboard/balance`, {
      ...queryConfig,
    });
  } catch (err: any) {
    return err.response;
  }
}

/**
 * 연도별 주문금액
 * GET /api/dashboard/order
 */
export async function getDashboardOrderApi(
  data?: GetDashboardOrderApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {};

    return await baseApi.get(`/api/dashboard/order`, {
      ...queryConfig,
    });
  } catch (err: any) {
    return err.response;
  }
}

/**
 * 연도별 입금금액
 * GET /api/dashboard/payment
 */
export async function getDashboardPaymentApi(
  data?: GetDashboardPaymentApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {};

    return await baseApi.get(`/api/dashboard/payment`, {
      ...queryConfig,
    });
  } catch (err: any) {
    return err.response;
  }
}

/**
 * 최근 1년 이내 자주구매한 제품 Top10
 * GET /api/dashboard/purchase
 */
export async function getDashboardPurchaseApi(
  data?: GetDashboardPurchaseApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {};

    return await baseApi.get(`/api/dashboard/purchase`, {
      ...queryConfig,
    });
  } catch (err: any) {
    return err.response;
  }
}

/**
 * 거래처 매출 순위
 * GET /api/dashboard/vendor/sales
 */
export async function getDashboardVendorSalesApi(
  data?: GetDashboardVendorSalesApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {};

    return await baseApi.get(`/api/dashboard/vendor/sales`, {
      ...queryConfig,
    });
  } catch (err: any) {
    return err.response;
  }
}

/**
 * 제품별 월매출
 * GET /api/dashboard/month/material
 */
export async function getDashboardMonthMaterialApi(
  data?: GetDashboardMonthMaterialApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {};

    return await baseApi.get(`/api/dashboard/month/material`, {
      ...queryConfig,
    });
  } catch (err: any) {
    return err.response;
  }
}

/**
 * 최근 거래 내역
 * GET /api/dashboard/transaction
 */
export async function getDashboardTransactionApi(
  data?: GetDashboardTransactionApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {};

    return await baseApi.get(`/api/dashboard/transaction`, {
      ...queryConfig,
    });
  } catch (err: any) {
    return err.response;
  }
}

/**
 * 계약 목록 조회
 * GET /api/dashboard/contract
 */
export async function getDashboardContractApi(
  data?: GetDashboardContractApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {};

    return await baseApi.get(`/api/dashboard/contract`, {
      ...queryConfig,
    });
  } catch (err: any) {
    return err.response;
  }
}

/**
 * 배너 조회[대시보드용]
 * GET /api/dashboard/banner
 */
export async function getDashboardBannerApi(
  data?: GetDashboardBannerApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {};

    return await baseApi.get(`/api/dashboard/banner`, {
      ...queryConfig,
    });
  } catch (err: any) {
    return err.response;
  }
}

import {
  GetDashboardBalanceApiForm,
  GetDashboardBannerApiForm,
  GetDashboardContractApiForm,
  GetDashboardMonthMaterialApiForm,
  GetDashboardOrderApiForm,
  GetDashboardPaymentApiForm,
  GetDashboardPurchaseApiForm,
  GetDashboardTransactionApiForm,
  GetDashboardVendorSalesApiForm,
} from '../interfaces/대시보드';
