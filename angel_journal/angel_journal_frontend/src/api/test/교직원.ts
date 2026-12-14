import qs from 'qs';

import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';
import { handleBlob } from './util/blob';

/**
 * 교직원 목록 조회
 * GET /api/worker
 */
export async function getWorkerApi(
  data: GetWorkerApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  params: data,
  
  
};
 
const res = await baseApi.get(`/api/worker`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

/**
 * 교직원 등록
 * POST /api/worker
 */
export async function postWorkerApi(
  data: PostWorkerApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.post(
  `/api/worker`,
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
 * 교직원 삭제
 * DELETE /api/worker
 */
export async function deleteWorkerApi(
  data: DeleteWorkerApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  params: data,
  paramsSerializer: (p:any)=>qs.stringify(p,{arrayFormat:'repeat'}),
  
};
 
const res = await baseApi.delete(`/api/worker`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

/**
 * 교직원 정보 수정
 * PATCH /api/worker
 */
export async function patchWorkerApi(

): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.patch(`/api/worker`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

/**
 * 교직원 단건 등록
 * POST /api/worker/only
 */
export async function postWorkerOnlyApi(
  data: PostWorkerOnlyApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.post(
  `/api/worker/only`,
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
 * 테이블 내용 엑셀 다운로드
 * GET /api/worker/excel
 */
export async function getWorkerExcelApi(
  data: GetWorkerExcelApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  params: data,
  
  
};
 
const res = await baseApi.get(`/api/worker/excel`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

/**
 * 엑셀로 교직원 추가
 * POST /api/worker/excel
 */
export async function postWorkerExcelApi(
  data: PostWorkerExcelApiForm
): Promise<DefaultResType> {
  try {
    
    const formData = new FormData();
    Object.entries(data || {}).forEach(([k,v]) => {
      if (Array.isArray(v)) {
        v.forEach(val => {
          if (typeof val === 'object' && !(val instanceof File) && !(val instanceof Blob)) {
            formData.append(k, JSON.stringify(val));
          } else {
            formData.append(k, val as any);
          }
        });
      } else if (v !== undefined && v !== null) {
        if (typeof v === 'object' && !(v instanceof File) && !(v instanceof Blob)) {
          formData.append(k, JSON.stringify(v));
        } else {
          formData.append(k, v as any);
        }
      }
    });
    

   const queryConfig = {
  
  
  headers: { 'Content-Type': 'multipart/form-data' },
};
 
const res = await baseApi.post(`/api/worker/excel`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

/**
 * 교직원 건강상태/주의사항 수정
 * PATCH /api/worker/{oid}/health
 */
export async function patchWorkerOidHealthApi(
  data: PatchWorkerOidHealthApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.patch(
  `/api/worker/${data.oid}/health`,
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
 * 교직원 인원 수
 * GET /api/worker/count
 */
export async function getWorkerCountApi(
  data: GetWorkerCountApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  params: data,
  
  
};
 
const res = await baseApi.get(`/api/worker/count`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

import { GetWorkerApiForm, PostWorkerApiForm, DeleteWorkerApiForm, PatchWorkerApiForm, PostWorkerOnlyApiForm, GetWorkerExcelApiForm, PostWorkerExcelApiForm, PatchWorkerOidHealthApiForm, GetWorkerCountApiForm } from './interface/교직원';
