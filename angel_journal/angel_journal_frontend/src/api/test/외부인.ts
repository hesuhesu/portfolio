
import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';
import { handleBlob } from './util/blob';

/**
 * 외부학생/외부인 목록 조회
 * GET /api/external-person
 */
export async function getExternalPersonApi(
  data: GetExternalPersonApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  params: data,
  
  
};
 
const res = await baseApi.get(`/api/external-person`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

/**
 * 외부학생/외부인 등록
 * POST /api/external-person
 */
export async function postExternalPersonApi(
  data: PostExternalPersonApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.post(
  `/api/external-person`,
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
 * 외부학생/기타외부인 건강상태/주의사항 수정
 * PATCH /api/external-person/{oid}/health
 */
export async function patchExternalPersonOidHealthApi(
  data: PatchExternalPersonOidHealthApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.patch(
  `/api/external-person/${data.oid}/health`,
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

import { GetExternalPersonApiForm, PostExternalPersonApiForm, PatchExternalPersonOidHealthApiForm } from './interface/외부인';
