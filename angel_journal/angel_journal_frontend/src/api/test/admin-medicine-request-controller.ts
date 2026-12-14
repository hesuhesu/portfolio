
import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';
import { handleBlob } from './util/blob';

/**
 * 의약품 등록 요청 정보 업데이트
 * PATCH /api/owner/medicine/request/{oid}
 */
export async function patchOwnerMedicineRequestOidApi(
  data: PatchOwnerMedicineRequestOidApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.patch(
  `/api/owner/medicine/request/${data.oid}`,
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
 * 의약품 등록 요청 관리 목록 조회
 * GET /api/owner/medicine/request
 */
export async function getOwnerMedicineRequestApi(
  data: GetOwnerMedicineRequestApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  params: data,
  
  
};
 
const res = await baseApi.get(`/api/owner/medicine/request`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

import { PatchOwnerMedicineRequestOidApiForm, GetOwnerMedicineRequestApiForm } from './interface/admin-medicine-request-controller';
