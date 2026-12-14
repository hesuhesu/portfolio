import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';
import { GetOwnerUserAggregateSearchApiForm } from '../interface/owner-user-aggregate';

const url = '/api/owner/user-aggregate';

// 접속자 집계 검색
export async function getOwnerUserAggregateSearchApi(
  data: GetOwnerUserAggregateSearchApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/search`, {
      params: data,
    });
  } catch (err: any) {
    return err?.response;
  }
}
