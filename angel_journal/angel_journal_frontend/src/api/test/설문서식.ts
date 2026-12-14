
import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';
import { handleBlob } from './util/blob';

/**
 * 설문 응답
 * POST /api/survey/{oid}/answer
 */
export async function postSurveyOidAnswerApi(
  data: PostSurveyOidAnswerApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.post(
  `/api/survey/${data.oid}/answer`,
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
 * 링크(UUID)로 조회
 * GET /api/survey
 */
export async function getSurveyApi(
  data: GetSurveyApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  params: data,
  
  
};
 
const res = await baseApi.get(`/api/survey`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

/**
 * 설문 서식 내용 단건 조회
 * GET /api/survey/{oid}
 */
export async function getSurveyOidApi(
  data: GetSurveyOidApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.get(`/api/survey/${data.oid}`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

/**
 * 설문 서식 목록 조회
 * GET /api/survey/list
 */
export async function getSurveyListApi(
  data: GetSurveyListApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  params: data,
  
  
};
 
const res = await baseApi.get(`/api/survey/list`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

import { PostSurveyOidAnswerApiForm, GetSurveyApiForm, GetSurveyOidApiForm, GetSurveyListApiForm } from './interface/설문서식';
