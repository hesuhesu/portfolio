import {
  GetDashboardSummaryApiForm,
  GetDashboardWorksApiForm,
} from '../interfaces/대시보드';
import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';
import { serializeSearchFieldParam } from '../common/utils/searchField';

/**
 * 진행중인 업무 목록 조회
 * GET /api/dashboard/works
 */
export async function getDashboardWorksApi(
  data?: GetDashboardWorksApiForm,
): Promise<DefaultResType> {
  try {
    const { searchField, ...rest } = data ?? {};
    const searchFieldParam = serializeSearchFieldParam(searchField);

    const queryConfig = {
      params: {
        ...rest,
        ...(searchFieldParam ? { searchField: searchFieldParam } : {}),
      },
    };

    return await baseApi.get(`/api/dashboard/works`, {
      ...queryConfig,
    });
  } catch (err: any) {
    throw err.response;
  }
}

/**
 * 대시보드 요약 통계 조회
 * GET /api/dashboard/summary
 */
export async function getDashboardSummaryApi(
  data?: GetDashboardSummaryApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {};

    return await baseApi.get(`/api/dashboard/summary`, {
      ...queryConfig,
    });
  } catch (err: any) {
    throw err.response;
  }
}
