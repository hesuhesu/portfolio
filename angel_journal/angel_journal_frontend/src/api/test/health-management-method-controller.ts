
import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';
import { handleBlob } from './util/blob';

/**
 * oid로 건강관리쪽지 조회(상세)
 * GET /api/health-management-method/{oid}
 */
export async function getHealthManagementMethodOidApi(
  data: GetHealthManagementMethodOidApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.get(`/api/health-management-method/${data.oid}`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

/**
 * 건강관리쪽지 내용 수정
 * PUT /api/health-management-method/{oid}
 */
export async function putHealthManagementMethodOidApi(
  data: PutHealthManagementMethodOidApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.put(
  `/api/health-management-method/${data.oid}`,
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

/**
 * diaryLogOid로 건강관리쪽지 조회(상세)
 * GET /api/health-management-method
 */
export async function getHealthManagementMethodApi(
  data: GetHealthManagementMethodApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  params: data,
  
  
};
 
const res = await baseApi.get(`/api/health-management-method`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

/**
 * 건강관리쪽지 생성
 * POST /api/health-management-method
 */
export async function postHealthManagementMethodApi(
  data: PostHealthManagementMethodApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.post(
  `/api/health-management-method`,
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

import { GetHealthManagementMethodOidApiForm, PutHealthManagementMethodOidApiForm, GetHealthManagementMethodApiForm, PostHealthManagementMethodApiForm } from './interface/health-management-method-controller';
