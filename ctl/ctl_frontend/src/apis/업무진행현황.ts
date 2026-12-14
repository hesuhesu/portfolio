import {
  GetProgressApiForm,
  GetProgressIdDetailApiForm,
} from '../interfaces/업무진행현황';
import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';
import { serializeSearchFieldParam } from '../common/utils/searchField';

/**
 * 업무 진행 현황 목록 조회
 * GET /api/progress
 */
export async function getProgressApi(
  data?: GetProgressApiForm,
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

    return await baseApi.get(`/api/progress`, {
      ...queryConfig,
    });
  } catch (err: any) {
    throw err.response;
  }
}

/**
 * 업무 진행 현황 상세 조회
 * GET /api/progress/{id}/detail
 */
export async function getProgressIdDetailApi(
  data?: GetProgressIdDetailApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {};

    return await baseApi.get(`/api/progress/${data?.id}/detail`, {
      ...queryConfig,
    });
  } catch (err: any) {
    throw err.response;
  }
}
