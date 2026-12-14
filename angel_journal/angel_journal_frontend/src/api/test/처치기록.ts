
import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';
import { handleBlob } from './util/blob';

/**
 * 처치 기록 저장
 * POST /api/treatment-log
 */
export async function postTreatmentLogApi(
  data: PostTreatmentLogApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.post(
  `/api/treatment-log`,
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
 * 처치 기록 내용 수정
 * PATCH /api/treatment-log/{oid}/content
 */
export async function patchTreatmentLogOidContentApi(
  data: PatchTreatmentLogOidContentApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.patch(
  `/api/treatment-log/${data.oid}/content`,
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
 * 처치 기록 삭제
 * DELETE /api/treatment-log/{treatmentLogOid}
 */
export async function deleteTreatmentLogTreatmentLogOidApi(
  data: DeleteTreatmentLogTreatmentLogOidApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  params: data,
  
  
};
 
const res = await baseApi.delete(`/api/treatment-log/${data.treatmentLogOid}`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

import { PostTreatmentLogApiForm, PatchTreatmentLogOidContentApiForm, DeleteTreatmentLogTreatmentLogOidApiForm } from './interface/처치기록';
