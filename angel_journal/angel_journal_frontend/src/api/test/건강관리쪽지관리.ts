
import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';
import { handleBlob } from './util/blob';

/**
 * 건강관리 쪽지 단일 조회
 * GET /api/admin/health-method/{oid}
 */
export async function getAdminHealthMethodOidApi(
  data: GetAdminHealthMethodOidApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.get(`/api/admin/health-method/${data.oid}`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

/**
 * 학교별 건강관리 쪽지 수정
 * PUT /api/admin/health-method/{oid}
 */
export async function putAdminHealthMethodOidApi(
  data: PutAdminHealthMethodOidApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.put(
  `/api/admin/health-method/${data.oid}`,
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
 * 학교별 건강관리 쪽지 삭제
 * DELETE /api/admin/health-method/{oid}
 */
export async function deleteAdminHealthMethodOidApi(
  data: DeleteAdminHealthMethodOidApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  params: data,
  
  
};
 
const res = await baseApi.delete(`/api/admin/health-method/${data.oid}`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

/**
 * 학교별 건강관리 쪽지 목록 조회
 * GET /api/admin/health-method
 */
export async function getAdminHealthMethodApi(
  data: GetAdminHealthMethodApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  params: data,
  
  
};
 
const res = await baseApi.get(`/api/admin/health-method`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

/**
 * 학교별 건강관리 쪽지 생성
 * POST /api/admin/health-method
 */
export async function postAdminHealthMethodApi(
  data: PostAdminHealthMethodApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.post(
  `/api/admin/health-method`,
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

import { GetAdminHealthMethodOidApiForm, PutAdminHealthMethodOidApiForm, DeleteAdminHealthMethodOidApiForm, GetAdminHealthMethodApiForm, PostAdminHealthMethodApiForm } from './interface/건강관리쪽지관리';
