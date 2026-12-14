
import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';
import { handleBlob } from './util/blob';

/**
 * 특정 학교, 증상계통에 속한 증상 목록 조회
 * GET /api/symptom
 */
export async function getSymptomApi(
  data: GetSymptomApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  params: data,
  
  
};
 
const res = await baseApi.get(`/api/symptom`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

/**
 * 병명 정보 생성/수정
 * POST /api/symptom
 */
export async function postSymptomApi(
  data: PostSymptomApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.post(
  `/api/symptom`,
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
 * 병명목록 전체 조회
 * GET /api/symptom/all
 */
export async function getSymptomAllApi(
  data: GetSymptomAllApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  params: data,
  
  
};
 
const res = await baseApi.get(`/api/symptom/all`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

/**
 * 병명 정보 삭제
 * DELETE /api/symptom/{oid}
 */
export async function deleteSymptomOidApi(
  data: DeleteSymptomOidApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  params: data,
  
  
};
 
const res = await baseApi.delete(`/api/symptom/${data.oid}`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

import { GetSymptomApiForm, PostSymptomApiForm, GetSymptomAllApiForm, DeleteSymptomOidApiForm } from './interface/증상';
