
import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';
import { handleBlob } from './util/blob';

/**
 * 접속자 집계 검색
 * GET /api/owner/user-aggregate/search
 */
export async function getOwnerUserAggregateSearchApi(
  data: GetOwnerUserAggregateSearchApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  params: data,
  
  
};
 
const res = await baseApi.get(`/api/owner/user-aggregate/search`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

import { GetOwnerUserAggregateSearchApiForm } from './interface/관리자접속자집계';
