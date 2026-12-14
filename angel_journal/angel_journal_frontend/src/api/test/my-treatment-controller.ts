import qs from 'qs';

import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';
import { handleBlob } from './util/blob';

/**
 * 나의 처방(맞춤 처방) 목록 조회
 * GET /api/my-treatment
 */
export async function getMyTreatmentApi(
  data: GetMyTreatmentApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  params: data,
  
  
};
 
const res = await baseApi.get(`/api/my-treatment`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

/**
 * 나의 처방(맞춤 처방) 저장 -  메인페이지
 * POST /api/my-treatment
 */
export async function postMyTreatmentApi(
  data: PostMyTreatmentApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.post(
  `/api/my-treatment`,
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
 * 나의 처방(맞춤 처방) 목록 삭제
 * DELETE /api/my-treatment
 */
export async function deleteMyTreatmentApi(
  data: DeleteMyTreatmentApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  params: data,
  paramsSerializer: (p:any)=>qs.stringify(p,{arrayFormat:'repeat'}),
  
};
 
const res = await baseApi.delete(`/api/my-treatment`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

/**
 * 나의 처방(맞춤 처방) 내 처방 추가
 * POST /api/my-treatment/treatment
 */
export async function postMyTreatmentTreatmentApi(
  data: PostMyTreatmentTreatmentApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.post(
  `/api/my-treatment/treatment`,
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
 * 나의 처방(맞춤 처방) 내 증상 추가
 * POST /api/my-treatment/symptom
 */
export async function postMyTreatmentSymptomApi(
  data: PostMyTreatmentSymptomApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.post(
  `/api/my-treatment/symptom`,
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
 * 나의 처방(맞춤 처방) 저장 -  맞춤 처방 페이지
 * POST /api/my-treatment/page
 */
export async function postMyTreatmentPageApi(
  data: PostMyTreatmentPageApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.post(
  `/api/my-treatment/page`,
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
 * 나의 처방(맞춤 처방) 목록 엑셀 다운
 * GET /api/my-treatment/excel
 */
export async function getMyTreatmentExcelApi(
  data: GetMyTreatmentExcelApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  params: data,
  
  
};
 
const res = await baseApi.get(`/api/my-treatment/excel`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

/**
 * 나의 처방(맞춤 처방) 내 증상/처치 삭제
 * DELETE /api/my-treatment/{oid}
 */
export async function deleteMyTreatmentOidApi(
  data: DeleteMyTreatmentOidApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  params: data,
  
  
};
 
const res = await baseApi.delete(`/api/my-treatment/${data.oid}`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

import { GetMyTreatmentApiForm, PostMyTreatmentApiForm, DeleteMyTreatmentApiForm, PostMyTreatmentTreatmentApiForm, PostMyTreatmentSymptomApiForm, PostMyTreatmentPageApiForm, GetMyTreatmentExcelApiForm, DeleteMyTreatmentOidApiForm } from './interface/my-treatment-controller';
