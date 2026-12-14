import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';

const url1 = '/api/admin/dashboard';

/**
 * 이용 현황 통계 (이용중인 건설사, 회원 수, 개설 현장 수, 신규피드백, 승인 대기 중인 건설사) - 시스템 관리자만 이용가능
 * GET /api/admin/dashboard/usage
 */
export async function getAdminDashboardUsageApi(): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url1}/usage`);
  } catch (err: any) {
    return err?.response;
  }
}

/**
 * 오늘 누적 요청 현황
 * GET /api/admin/dashboard/total/request
 */
export async function getAdminDashboardTotalRequestApi(): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url1}/total/request`);
  } catch (err: any) {
    return err?.response;
  }
}

/**
 * 지급 완료 금액 현황
 * GET /api/admin/dashboard/total/payment
 */
export async function getAdminDashboardTotalPaymentApi(): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url1}/total/payment`);
  } catch (err: any) {
    return err?.response;
  }
}

/**
 * 년도별 회원 현황 월 그래프 조회
 * GET /api/admin/dashboard/member/{year}
 */
export async function getAdminDashboardMemberYearApi(
  year: number,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url1}/member/${year}`);
  } catch (err: any) {
    return err?.response;
  }
}

/**
 * 년도별 발주 금액, 발주 건수 월 그래프 조회
 * GET /api/admin/dashboard/material/{year}
 */
export async function getAdminDashboardMaterialYearApi(
  year: number,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url1}/material/${year}`);
  } catch (err: any) {
    return err?.response;
  }
}

const url2 = '/api/manager/dashboard';

/**
 * 오늘 누적 요청 현황
 * GET /api/manager/dashboard/total/request/{siteId}
 */
export async function getManagerDashboardTotalRequestSiteIdApi(
  siteId: number | null,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url2}/total/request/${siteId}`);
  } catch (err: any) {
    return err?.response;
  }
}

/**
 * 지급 완료 금액 현황
 * GET /api/manager/dashboard/total/payment/{siteId}
 */
export async function getManagerDashboardTotalPaymentSiteIdApi(
  siteId: number | null,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url2}/total/payment/${siteId}`);
  } catch (err: any) {
    return err?.response;
  }
}

/**
 * 중복 요청 현황
 * GET /api/manager/dashboard/overlap/{siteId}
 */
export async function getManagerDashboardOverlapSiteIdApi(
  siteId: number | null,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url2}/overlap/${siteId}`);
  } catch (err: any) {
    return err?.response;
  }
}

/**
 * 멤버 현황 조회 - CEO, 관리자 용
 * GET /api/manager/dashboard/member/{siteId}
 */
export async function getManagerDashboardMemberSiteIdApi(
  siteId: number | null,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url2}/member/${siteId}`);
  } catch (err: any) {
    return err?.response;
  }
}

/**
 * 년도별 발주 금액, 발주 건수 월 그래프 조회
 * GET /api/manager/dashboard/material/{year}/{siteId}
 */
export async function getManagerDashboardMaterialYearSiteIdApi({
  year,
  siteId,
}: {
  year: string;
  siteId: number | null;
}): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url2}/material/${year}/${siteId}`);
  } catch (err: any) {
    return err?.response;
  }
}

/**
 * 자재 요청 현황 조회 - CEO, 관리자 용
 * GET /api/manager/dashboard/material/request/overview/{siteId}
 */
export async function getManagerDashboardMaterialRequestOverviewSiteIdApi(
  siteId: number | null,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url2}/material/request/overview/${siteId}`);
  } catch (err: any) {
    return err?.response;
  }
}

/**
 * 과지급 품목, 금액 현황
 * GET /api/manager/dashboard/material/over/payment/{siteId}
 */
export async function getManagerDashboardMaterialOverPaymentSiteIdApi(
  siteId: number | null,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url2}/material/over/payment/${siteId}`);
  } catch (err: any) {
    return err?.response;
  }
}

/**
 * 과지급 카테고리 그래프 조회
 * GET /api/manager/dashboard/material/over/payment/category/{siteId}
 */
export async function getManagerDashboardMaterialOverPaymentCategorySiteIdApi(
  siteId: number | null,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(
      `${url2}/material/over/payment/category/${siteId}`,
    );
  } catch (err: any) {
    return err?.response;
  }
}

/**
 * 자재 금액 합계
 * GET /api/manager/dashboard/material/data/total/price/{siteId}
 */
export async function getManagerDashboardMaterialDataTotalPriceSiteIdApi(
  siteId: number | null,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url2}/material/data/total/price/${siteId}`);
  } catch (err: any) {
    return err?.response;
  }
}
