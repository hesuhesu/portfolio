import { GetResultsApiForm } from '../interfaces/최종결과지';
import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';
import { serializeSearchFieldParam } from '../common/utils/searchField';

/**
 * 최종 결과지 목록 조회
 * GET /api/results
 */
export async function getResultsApi(
  data?: GetResultsApiForm,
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

    return await baseApi.get(`/api/results`, {
      ...queryConfig,
    });
  } catch (err: any) {
    throw err.response;
  }
}
