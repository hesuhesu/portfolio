
import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';
import { handleBlob } from './util/blob';

/**
 * 문진표 질문관리 수정
 * PATCH /api/admin/medical-survey/{oid}
 */
export async function patchAdminMedicalSurveyOidApi(
  data: PatchAdminMedicalSurveyOidApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.patch(
  `/api/admin/medical-survey/${data.oid}`,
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
 * 문진표 질문관리 조회 by school_oid (없으면 자동 생성)
 * GET /api/admin/medical-survey
 */
export async function getAdminMedicalSurveyApi(
  data: GetAdminMedicalSurveyApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  params: data,
  
  
};
 
const res = await baseApi.get(`/api/admin/medical-survey`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

import { PatchAdminMedicalSurveyOidApiForm, GetAdminMedicalSurveyApiForm } from './interface/문진표질문관리';
