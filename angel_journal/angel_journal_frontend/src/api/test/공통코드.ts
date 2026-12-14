
import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';
import { handleBlob } from './util/blob';

/**
 * 특정 카테고리 공통코드 목록 조회
 * GET /api/commcode
 */
export async function getCommcodeApi(
  data: GetCommcodeApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  params: data,
  
  
};
 
const res = await baseApi.get(`/api/commcode`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

/**
 * 처치 목록 조회
 * GET /api/commcode/solution
 */
export async function getCommcodeSolutionApi(
  data: GetCommcodeSolutionApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  params: data,
  
  
};
 
const res = await baseApi.get(`/api/commcode/solution`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

import { GetCommcodeApiForm, GetCommcodeSolutionApiForm } from './interface/공통코드';
