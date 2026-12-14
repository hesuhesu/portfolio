
import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';
import { handleBlob } from './util/blob';

/**
 * 관리자 권한 양도하기
 * POST /api/admin/member/transfer-admin
 */
export async function postAdminMemberTransferAdminApi(
  data: PostAdminMemberTransferAdminApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.post(
  `/api/admin/member/transfer-admin`,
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
 * 사용자 내보내기
 * POST /api/admin/member/send-out
 */
export async function postAdminMemberSendOutApi(
  data: PostAdminMemberSendOutApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.post(
  `/api/admin/member/send-out`,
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
 * 사용자 승인/반려
 * POST /api/admin/member/allow-deny
 */
export async function postAdminMemberAllowDenyApi(
  data: PostAdminMemberAllowDenyApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.post(
  `/api/admin/member/allow-deny`,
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
 * 일지 사용 현황
 * GET /api/member/using-list
 */
export async function getMemberUsingListApi(
  data: GetMemberUsingListApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  params: data,
  
  
};
 
const res = await baseApi.get(`/api/member/using-list`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

import { PostAdminMemberTransferAdminApiForm, PostAdminMemberSendOutApiForm, PostAdminMemberAllowDenyApiForm, GetMemberUsingListApiForm } from './interface/사용자관련관리';
