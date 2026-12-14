
import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';
import { handleBlob } from './util/blob';

/**
 * 메인 배너 정보 수정
 * PATCH /api/owner/banner
 */
export async function patchOwnerBannerApi(
  data: PatchOwnerBannerApiForm
): Promise<DefaultResType> {
  try {
    
    const formData = new FormData();
    Object.entries(data || {}).forEach(([k,v]) => {
      if (Array.isArray(v)) {
        v.forEach(val => {
          if (typeof val === 'object' && !(val instanceof File) && !(val instanceof Blob)) {
            formData.append(k, JSON.stringify(val));
          } else {
            formData.append(k, val as any);
          }
        });
      } else if (v !== undefined && v !== null) {
        if (typeof v === 'object' && !(v instanceof File) && !(v instanceof Blob)) {
          formData.append(k, JSON.stringify(v));
        } else {
          formData.append(k, v as any);
        }
      }
    });
    

   const queryConfig = {
  
  
  headers: { 'Content-Type': 'multipart/form-data' },
};
 
const res = await baseApi.patch(`/api/owner/banner`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

/**
 * 메인 배너 정보 조회
 * GET /api/banner
 */
export async function getBannerApi(

): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.get(`/api/banner`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

import { PatchOwnerBannerApiForm, GetBannerApiForm } from './interface/배너(Adminsettings)';
