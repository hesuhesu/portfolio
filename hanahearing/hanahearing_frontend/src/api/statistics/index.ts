import { DefaultResType } from '../../common/types/response';
import { baseApi } from '../../common/utils/axiosConfig';
import {
  GetStatCustomerRegisterChartApiForm,
  GetStatCustomerTaskDailyChartApiForm,
  GetStatCustomerTaskFranchiseChartApiForm,
} from '../../page/statistics/interface/customer';
import { StatisticsManufacturerMarginSearchParamType } from '../../page/statistics/interface/manufacturer';
import {
  GetStatMarginFranchiseApiForm,
  GetStatMarginFranchiseChartApiForm,
  GetStatMarginManufacturerApiForm,
  GetStatProfitApiForm,
  GetStatProfitChartApiForm,
  GetStatTurnoverApiForm,
  GetStatTurnoverChartApiForm,
  GetStatTurnoverDualApiForm,
  GetStatTurnoverMergedApiForm,
} from '../../page/statistics/interface/sales_revenue';

const old_url = 'api/statics/margin';

export async function getStatisticsManufacturerMarginApi(
  data: StatisticsManufacturerMarginSearchParamType,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${old_url}/product`, { params: data });
  } catch (err: any) {
    throw err?.response;
  }
}

export async function getStatisticsFranchiseMarginApi(
  data: any,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${old_url}/franchise/${data.franchiseId}`, {
      params: data,
    });
  } catch (err: any) {
    throw err?.response;
  }
}

const url = 'api/stat';

export async function getStatTurnoverApi(
  data: GetStatTurnoverApiForm,
): Promise<DefaultResType> {
  // 매출입 통계 가맹점 별 매출입 현황 목록 조회
  try {
    return await baseApi.get(`${url}/turnover`, { params: data });
  } catch (err: any) {
    throw err?.response;
  }
}

export async function getStatTurnoverMergedApi(
  data: GetStatTurnoverMergedApiForm,
): Promise<DefaultResType> {
  // 매출입 통계 가맹점 별 매출입 현황 월별 상세 내역 조회(통합보기)
  try {
    return await baseApi.get(`${url}/turnover/merged`, { params: data });
  } catch (err: any) {
    throw err?.response;
  }
}

export async function getStatTurnoverDualApi(
  data: GetStatTurnoverDualApiForm,
): Promise<DefaultResType> {
  // 매출입 통계 가맹점 별 매출입 현황 월별 상세 내역 조회(분리보기)
  try {
    return await baseApi.get(`${url}/turnover/dual`, { params: data });
  } catch (err: any) {
    throw err?.response;
  }
}

export async function getStatTurnoverChartApi(
  data: GetStatTurnoverChartApiForm,
): Promise<DefaultResType> {
  // 매출입 통계 가맹점 별 매출입 현황 목록 차트 조회
  try {
    return await baseApi.get(`${url}/turnover/chart`, { params: data });
  } catch (err: any) {
    throw err?.response;
  }
}

export async function getStatTurnoverExcelDownloadApi(
  data: Pick<
    GetStatTurnoverMergedApiForm,
    | 'franchiseId'
    | 'startAt'
    | 'endAt'
    | 'hearingAidInclude'
    | 'hearingAidExclude'
    | 'repair'
  >,
): Promise<DefaultResType> {
  // 매출입 통계 가맹점 별 매출입 현황 월별 상세 내역 엑셀 다운로드
  try {
    return await baseApi.get(`${url}/turnover/excel-download`, {
      params: data,
      responseType: 'blob',
    });
  } catch (err: any) {
    throw err?.response;
  }
}

export async function getStatProfitApi(
  data: GetStatProfitApiForm,
): Promise<DefaultResType> {
  // 매출입 통계 가맹점 별 손익 조회
  try {
    return await baseApi.get(`${url}/profit`, { params: data });
  } catch (err: any) {
    throw err?.response;
  }
}

export async function getStatProfitChartApi(
  data: GetStatProfitChartApiForm,
): Promise<DefaultResType> {
  // 매출입 통계 가맹점 별 손익 차트 조회
  try {
    return await baseApi.get(`${url}/profit/chart`, { params: data });
  } catch (err: any) {
    throw err?.response;
  }
}

export async function getStatMarginManufacturerApi(
  data: GetStatMarginManufacturerApiForm,
): Promise<DefaultResType> {
  // 매출입 통계 상품 제조사 별 마진율 조회
  try {
    return await baseApi.get(`${url}/margin/manufacturer`, { params: data });
  } catch (err: any) {
    throw err?.response;
  }
}

export async function getStatMarginManufacturerChartApi(
  data: GetStatMarginManufacturerApiForm,
): Promise<DefaultResType> {
  // 매출입 통계 상품 제조사 별 마진율 차트 조회
  try {
    return await baseApi.get(`${url}/margin/manufacturer/chart`, {
      params: data,
    });
  } catch (err: any) {
    throw err?.response;
  }
}

export async function getStatMarginFranchiseApi(
  data: GetStatMarginFranchiseApiForm,
): Promise<DefaultResType> {
  // 매출입 통계 상품 가맹점 별 마진율 조회
  try {
    return await baseApi.get(`${url}/margin/franchise`, {
      params: data,
    });
  } catch (err: any) {
    throw err?.response;
  }
}

export async function getStatMarginFranchiseChartApi(
  data: GetStatMarginFranchiseChartApiForm,
): Promise<DefaultResType> {
  // 매출입 통계 상품 가맹점 별 마진율 차트 조회
  try {
    return await baseApi.get(`${url}/margin/franchise/chart`, {
      params: data,
    });
  } catch (err: any) {
    throw err?.response;
  }
}

export async function getStatCustomerTaskFranchiseChartApi(
  data: GetStatCustomerTaskFranchiseChartApiForm,
): Promise<DefaultResType> {
  // 고객 통계 업무 현황 가맹점별 차트 조회
  try {
    return await baseApi.get(`${url}/customer/task/franchise/chart`, {
      params: data,
    });
  } catch (err: any) {
    throw err?.response;
  }
}

export async function getStatCustomerTaskDailyChartApi(
  data: GetStatCustomerTaskDailyChartApiForm,
): Promise<DefaultResType> {
  // 고객 통계 업무 현황 일별 차트 조회
  try {
    return await baseApi.get(`${url}/customer/task/daily/chart`, {
      params: data,
    });
  } catch (err: any) {
    throw err?.response;
  }
}

export async function getStatCustomerRegisterChartApi(
  data: GetStatCustomerRegisterChartApiForm,
): Promise<DefaultResType> {
  // 고객 통계 등록 현황 차트 조회
  try {
    return await baseApi.get(`${url}/customer/register/chart`, {
      params: data,
    });
  } catch (err: any) {
    throw err?.response;
  }
}
