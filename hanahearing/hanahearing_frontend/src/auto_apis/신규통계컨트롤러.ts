import {
  GetNewStatisticsApiForm,
  PostNewStatisticsApiForm,
  GetNewStatisticsNewStatisticsIdApiForm,
  PostNewStatisticsNewStatisticsIdApiForm,
  DeleteNewStatisticsNewStatisticsIdApiForm,
  GetNewStatisticsNewStatisticsIdSummaryApiForm,
  GetNewStatisticsChartAdMonthlyTrendApiForm,
  GetNewStatisticsChartAdPlatformTotalApiForm,
  GetNewStatisticsChartCenterCompareApiForm,
  GetNewStatisticsChartCenterDetailApiForm,
  GetNewStatisticsChartCostTrendApiForm,
  GetNewStatisticsChartFranchiseAvgNetProfitApiForm,
  GetNewStatisticsChartFranchiseAvgSalesApiForm,
  GetNewStatisticsChartHqRevenueApiForm,
  PostNewStatisticsExcelApiForm,
  GetNewStatisticsExcelDownloadApiForm,
  GetNewStatisticsExcelTemplateApiForm,
  GetNewStatisticsHqMonitoringApiForm,
  GetNewStatisticsHqProfitApiForm,
  GetNewStatisticsChartProfitAnalysisApiForm,
} from '../auto_interfaces/신규통계컨트롤러';

import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';
import { handleBlob } from './util/blob';

/**
 * 신규 통계 정보 목록 검색
 * GET /api/newStatistics
 */
export async function getNewStatisticsApi(
  data?: GetNewStatisticsApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {
      params: data ? { ...data } : undefined,
    };

    return await baseApi.get(`/api/newStatistics`, {
      ...queryConfig,
    });
  } catch (err: any) {
    throw err.response;
  }
}

/**
 * 신규 통계 정보 입력
 * POST /api/newStatistics
 */
export async function postNewStatisticsApi(
  data?: PostNewStatisticsApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {};

    return await baseApi.post(`/api/newStatistics`, data, {
      ...queryConfig,
    });
  } catch (err: any) {
    throw err.response;
  }
}

/**
 * 신규 통계 상세 조회
 * GET /api/newStatistics/{newStatisticsId}
 */
export async function getNewStatisticsNewStatisticsIdApi(
  data?: GetNewStatisticsNewStatisticsIdApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {};

    return await baseApi.get(`/api/newStatistics/${data?.newStatisticsId}`, {
      ...queryConfig,
    });
  } catch (err: any) {
    throw err.response;
  }
}

/**
 * 신규 통계 정보 수정
 * POST /api/newStatistics/{newStatisticsId}
 */
export async function postNewStatisticsNewStatisticsIdApi(
  data?: PostNewStatisticsNewStatisticsIdApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {};

    return await baseApi.post(
      `/api/newStatistics/${data?.newStatisticsId}`,
      data,
      {
        ...queryConfig,
      },
    );
  } catch (err: any) {
    throw err.response;
  }
}

/**
 * 신규 통계 삭제
 * DELETE /api/newStatistics/{newStatisticsId}
 */
export async function deleteNewStatisticsNewStatisticsIdApi(
  data?: DeleteNewStatisticsNewStatisticsIdApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {};

    return await baseApi.delete(`/api/newStatistics/${data?.newStatisticsId}`, {
      ...queryConfig,
    });
  } catch (err: any) {
    throw err.response;
  }
}

/**
 * 신규 통계 비용 요약 조회
 * GET /api/newStatistics/{newStatisticsId}/summary
 */
export async function getNewStatisticsNewStatisticsIdSummaryApi(
  data?: GetNewStatisticsNewStatisticsIdSummaryApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {};

    return await baseApi.get(
      `/api/newStatistics/${data?.newStatisticsId}/summary`,
      {
        ...queryConfig,
      },
    );
  } catch (err: any) {
    throw err.response;
  }
}

/**
 * 월별 광고비 추이 차트
 * GET /api/newStatistics/chart/ad-monthly-trend
 */
export async function getNewStatisticsChartAdMonthlyTrendApi(
  data?: GetNewStatisticsChartAdMonthlyTrendApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {
      params: data ? { ...data } : undefined,
    };

    return await baseApi.get(`/api/newStatistics/chart/ad-monthly-trend`, {
      ...queryConfig,
    });
  } catch (err: any) {
    throw err.response;
  }
}

/**
 * 플랫폼별 광고비 총액 차트
 * GET /api/newStatistics/chart/ad-platform-total
 */
export async function getNewStatisticsChartAdPlatformTotalApi(
  data?: GetNewStatisticsChartAdPlatformTotalApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {
      params: data ? { ...data } : undefined,
    };

    return await baseApi.get(`/api/newStatistics/chart/ad-platform-total`, {
      ...queryConfig,
    });
  } catch (err: any) {
    throw err.response;
  }
}

/**
 * 센터별 비용 구조 비교 차트
 * GET /api/newStatistics/chart/center-compare
 */
export async function getNewStatisticsChartCenterCompareApi(
  data?: GetNewStatisticsChartCenterCompareApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {
      params: data ? { ...data } : undefined,
    };

    return await baseApi.get(`/api/newStatistics/chart/center-compare`, {
      ...queryConfig,
    });
  } catch (err: any) {
    throw err.response;
  }
}

/**
 * 센터별 비용 구조 상세 차트
 * GET /api/newStatistics/chart/center-detail
 */
export async function getNewStatisticsChartCenterDetailApi(
  data?: GetNewStatisticsChartCenterDetailApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {
      params: data ? { ...data } : undefined,
    };

    return await baseApi.get(`/api/newStatistics/chart/center-detail`, {
      ...queryConfig,
    });
  } catch (err: any) {
    throw err.response;
  }
}

/**
 * 월별 비용 항목별 추이 차트
 * GET /api/newStatistics/chart/cost-trend
 */
export async function getNewStatisticsChartCostTrendApi(
  data?: GetNewStatisticsChartCostTrendApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {
      params: data ? { ...data } : undefined,
    };

    return await baseApi.get(`/api/newStatistics/chart/cost-trend`, {
      ...queryConfig,
    });
  } catch (err: any) {
    throw err.response;
  }
}

/**
 * 점포별 평균 순이익 비교 차트
 * GET /api/newStatistics/chart/franchise-avg-net-profit
 */
export async function getNewStatisticsChartFranchiseAvgNetProfitApi(
  data?: GetNewStatisticsChartFranchiseAvgNetProfitApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {
      params: data ? { ...data } : undefined,
    };

    return await baseApi.get(
      `/api/newStatistics/chart/franchise-avg-net-profit`,
      {
        ...queryConfig,
      },
    );
  } catch (err: any) {
    throw err.response;
  }
}

/**
 * 점포별 평균 매출 비교 차트
 * GET /api/newStatistics/chart/franchise-avg-sales
 */
export async function getNewStatisticsChartFranchiseAvgSalesApi(
  data?: GetNewStatisticsChartFranchiseAvgSalesApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {
      params: data ? { ...data } : undefined,
    };

    return await baseApi.get(`/api/newStatistics/chart/franchise-avg-sales`, {
      ...queryConfig,
    });
  } catch (err: any) {
    throw err.response;
  }
}

/**
 * 가맹점별 본사 수익 차트
 * GET /api/newStatistics/chart/hq-revenue
 */
export async function getNewStatisticsChartHqRevenueApi(
  data?: GetNewStatisticsChartHqRevenueApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {
      params: data ? { ...data } : undefined,
    };

    return await baseApi.get(`/api/newStatistics/chart/hq-revenue`, {
      ...queryConfig,
    });
  } catch (err: any) {
    throw err.response;
  }
}

/**
 * 신규 통계 엑셀 업로드
 * POST /api/newStatistics/excel
 */
export async function postNewStatisticsExcelApi(
  data?: PostNewStatisticsExcelApiForm,
): Promise<DefaultResType> {
  try {
    const formData = new FormData();
    Object.entries(data || {}).forEach(([k, v]) => {
      if (Array.isArray(v)) {
        v.forEach((val) => {
          if (
            typeof val === 'object' &&
            !(val instanceof File) &&
            !(val instanceof Blob)
          ) {
            formData.append(k, JSON.stringify(val));
          } else {
            formData.append(k, val as any);
          }
        });
      } else if (v !== undefined && v !== null) {
        if (
          typeof v === 'object' &&
          !(v instanceof File) &&
          !(v instanceof Blob)
        ) {
          formData.append(k, JSON.stringify(v));
        } else {
          formData.append(k, v as any);
        }
      }
    });

    const queryConfig = {
      headers: { 'Content-Type': 'multipart/form-data' },
    };

    return await baseApi.post(`/api/newStatistics/excel`, formData, {
      ...queryConfig,
    });
  } catch (err: any) {
    throw err.response;
  }
}

/** @preserve
 * 신규 통계 엑셀 다운로드
 * GET /api/newStatistics/excel/download
 */
export async function getNewStatisticsExcelDownloadApi(
  data?: GetNewStatisticsExcelDownloadApiForm,
): Promise<Blob> {
  try {
    const queryConfig = {
      params: data ? { ...data } : undefined,
    };

    return await baseApi.get(`/api/newStatistics/excel/download`, {
      ...queryConfig,
      responseType: 'blob',
    });
  } catch (err: any) {
    throw err.response;
  }
}

/** @preserve
 * 신규 통계 엑셀 템플릿 다운로드
 * GET /api/newStatistics/excel/template
 */
export async function getNewStatisticsExcelTemplateApi(
  data?: GetNewStatisticsExcelTemplateApiForm,
): Promise<Blob> {
  try {
    const queryConfig = {};

    return await baseApi.get(`/api/newStatistics/excel/template`, {
      ...queryConfig,
      responseType: 'blob',
    });
  } catch (err: any) {
    throw err.response;
  }
}

/**
 * 가맹점별 본사 납품 모니터링
 * GET /api/newStatistics/hq-monitoring
 */
export async function getNewStatisticsHqMonitoringApi(
  data?: GetNewStatisticsHqMonitoringApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {
      params: data ? { ...data } : undefined,
    };

    return await baseApi.get(`/api/newStatistics/hq-monitoring`, {
      ...queryConfig,
    });
  } catch (err: any) {
    throw err.response;
  }
}

/**
 * 가맹점별 본사 영업이익 목록
 * GET /api/newStatistics/hq-profit
 */
export async function getNewStatisticsHqProfitApi(
  data?: GetNewStatisticsHqProfitApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {
      params: data ? { ...data } : undefined,
    };

    return await baseApi.get(`/api/newStatistics/hq-profit`, {
      ...queryConfig,
    });
  } catch (err: any) {
    throw err.response;
  }
}

/**
 * 손익분석 차트
 * GET /api/newStatistics/chart/profit-analysis
 */
export async function getNewStatisticsChartProfitAnalysisApi(
  data?: GetNewStatisticsChartProfitAnalysisApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {
      params: data ? { ...data } : undefined,
    };

    return await baseApi.get(`/api/newStatistics/chart/profit-analysis`, {
      ...queryConfig,
    });
  } catch (err: any) {
    throw err.response;
  }
}
