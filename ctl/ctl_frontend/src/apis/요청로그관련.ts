import { GetCriticalLogApiForm } from '../interfaces/요청로그관련';
import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';
import { serializeSearchFieldParam } from '../common/utils/searchField';

/**
 * 팀장/본부장 결재자 승인 요청 로그 목록 조회
 * GET /api/critical/log
 */
export async function getCriticalLogApi(
  data?: GetCriticalLogApiForm,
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

    return await baseApi.get(`/api/critical/log`, {
      ...queryConfig,
    });
  } catch (err: any) {
    throw err.response;
  }
}
