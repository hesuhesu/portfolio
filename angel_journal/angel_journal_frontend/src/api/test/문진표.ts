
import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';
import { handleBlob } from './util/blob';

/**
 * 진료 대기 상태 수정
 * PUT /api/medical-survey/{oid}/waiting-state
 */
export async function putMedicalSurveyOidWaitingStateApi(
  data: PutMedicalSurveyOidWaitingStateApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.put(
  `/api/medical-survey/${data.oid}/waiting-state`,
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
 * 문진표 저장
 * POST /api/medical-survey
 */
export async function postMedicalSurveyApi(
  data: PostMedicalSurveyApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.post(
  `/api/medical-survey`,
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
 * 문진표 조회
 * GET /api/medical-survey/{medicalSurveyOid}
 */
export async function getMedicalSurveyMedicalSurveyOidApi(
  data: GetMedicalSurveyMedicalSurveyOidApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.get(`/api/medical-survey/${data.medicalSurveyOid}`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

/**
 * 진료 대기자 목록
 * GET /api/medical-survey/waiting
 */
export async function getMedicalSurveyWaitingApi(
  data: GetMedicalSurveyWaitingApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  params: data,
  
  
};
 
const res = await baseApi.get(`/api/medical-survey/waiting`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

import { PutMedicalSurveyOidWaitingStateApiForm, PostMedicalSurveyApiForm, GetMedicalSurveyMedicalSurveyOidApiForm, GetMedicalSurveyWaitingApiForm } from './interface/문진표';
