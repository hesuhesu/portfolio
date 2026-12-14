
import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';
import { handleBlob } from './util/blob';

/**
 * 대기 현황 조회
 * GET /api/statistics/wait/search
 */
export async function getStatisticsWaitSearchApi(
  data: GetStatisticsWaitSearchApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  params: data,
  
  
};
 
const res = await baseApi.get(`/api/statistics/wait/search`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

/**
 * 대기 기록 다중 삭제
 * DELETE /api/statistics/wait
 */
export async function deleteStatisticsWaitApi(
  data: DeleteStatisticsWaitApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.delete(
  `/api/statistics/wait`,
  data,
  {
    ...queryConfig,
    
  }
);
return res;

  } catch (err: any) {
    return err;
  }
}

import { GetStatisticsWaitSearchApiForm, DeleteStatisticsWaitApiForm } from './interface/대기현황';
