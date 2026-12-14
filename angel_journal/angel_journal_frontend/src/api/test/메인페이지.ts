
import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';
import { handleBlob } from './util/blob';

/**
 * 메인페이지 유저 검색
 * GET /api/main/user
 */
export async function getMainUserApi(
  data: GetMainUserApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  params: data,
  
  
};
 
const res = await baseApi.get(`/api/main/user`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

/**
 * 메인페이지 종합 데이터 조회 (지속 수정 중)
 * GET /api/main/all
 */
export async function getMainAllApi(
  data: GetMainAllApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  params: data,
  
  
};
 
const res = await baseApi.get(`/api/main/all`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

import { GetMainUserApiForm, GetMainAllApiForm } from './interface/메인페이지';
