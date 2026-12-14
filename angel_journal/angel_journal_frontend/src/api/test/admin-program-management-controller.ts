
import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';
import { handleBlob } from './util/blob';

/**
 * 
 * GET /api/admin/program-management
 */
export async function getAdminProgramManagementApi(

): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.get(`/api/admin/program-management`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

/**
 * 
 * PATCH /api/admin/program-management
 */
export async function patchAdminProgramManagementApi(
  data: PatchAdminProgramManagementApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.patch(
  `/api/admin/program-management`,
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

import { GetAdminProgramManagementApiForm, PatchAdminProgramManagementApiForm } from './interface/admin-program-management-controller';
