
import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';
import { handleBlob } from './util/blob';

/**
 * 설문 서식 생성/수정
 * POST /api/admin/survey
 */
export async function postAdminSurveyApi(
  data: PostAdminSurveyApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.post(
  `/api/admin/survey`,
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
 * 설문 서식 삭제
 * DELETE /api/admin/survey
 */
export async function deleteAdminSurveyApi(
  data: DeleteAdminSurveyApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  params: data,
  
  
};
 
const res = await baseApi.delete(`/api/admin/survey`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

/**
 * 링크(UUID) 업데이트
 * PATCH /api/admin/survey/{oid}/link
 */
export async function patchAdminSurveyOidLinkApi(
  data: PatchAdminSurveyOidLinkApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.patch(
  `/api/admin/survey/${data.oid}/link`,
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
 * 설문 응답 통계 조회
 * GET /api/admin/survey/{oid}/statistic
 */
export async function getAdminSurveyOidStatisticApi(
  data: GetAdminSurveyOidStatisticApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.get(`/api/admin/survey/${data.oid}/statistic`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

import { PostAdminSurveyApiForm, DeleteAdminSurveyApiForm, PatchAdminSurveyOidLinkApiForm, GetAdminSurveyOidStatisticApiForm } from './interface/설문서식관리';
