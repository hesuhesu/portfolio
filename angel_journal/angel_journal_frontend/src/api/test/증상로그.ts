
import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';
import { handleBlob } from './util/blob';

/**
 * 증상 기록 저장
 * POST /api/symptom-log
 */
export async function postSymptomLogApi(
  data: PostSymptomLogApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.post(
  `/api/symptom-log`,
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
 * 증상 기록 내용 수정
 * PATCH /api/symptom-log/{oid}/content
 */
export async function patchSymptomLogOidContentApi(
  data: PatchSymptomLogOidContentApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.patch(
  `/api/symptom-log/${data.oid}/content`,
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
 * 증상 기록 삭제
 * DELETE /api/symptom-log/{symptomLogOid}
 */
export async function deleteSymptomLogSymptomLogOidApi(
  data: DeleteSymptomLogSymptomLogOidApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  params: data,
  
  
};
 
const res = await baseApi.delete(`/api/symptom-log/${data.symptomLogOid}`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

import { PostSymptomLogApiForm, PatchSymptomLogOidContentApiForm, DeleteSymptomLogSymptomLogOidApiForm } from './interface/증상로그';
