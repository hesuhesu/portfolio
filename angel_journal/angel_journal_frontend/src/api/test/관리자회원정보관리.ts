
import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';
import { handleBlob } from './util/blob';

/**
 * 회원정보 수정
 * PUT /api/owner/adminsettings/user/members/{memberOid}
 */
export async function putOwnerAdminsettingsUserMembersMemberOidApi(
  data: PutOwnerAdminsettingsUserMembersMemberOidApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.put(
  `/api/owner/adminsettings/user/members/${data.memberOid}`,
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
 * 인증 방식 설정 조회
 * GET /api/owner/adminsettings/user/config/auth-way
 */
export async function getOwnerAdminsettingsUserConfigAuthWayApi(

): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.get(`/api/owner/adminsettings/user/config/auth-way`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

/**
 * 인증 방식 설정 수정
 * PUT /api/owner/adminsettings/user/config/auth-way
 */
export async function putOwnerAdminsettingsUserConfigAuthWayApi(
  data: PutOwnerAdminsettingsUserConfigAuthWayApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.put(
  `/api/owner/adminsettings/user/config/auth-way`,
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
 * 회원 복구
 * PATCH /api/owner/adminsettings/user/members/{memberOid}/restore
 */
export async function patchOwnerAdminsettingsUserMembersMemberOidRestoreApi(
  data: PatchOwnerAdminsettingsUserMembersMemberOidRestoreApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.patch(`/api/owner/adminsettings/user/members/${data.memberOid}/restore`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

/**
 * 회원 검색
 * GET /api/owner/adminsettings/user/search
 */
export async function getOwnerAdminsettingsUserSearchApi(
  data: GetOwnerAdminsettingsUserSearchApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  params: data,
  
  
};
 
const res = await baseApi.get(`/api/owner/adminsettings/user/search`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

/**
 * 회원 로그인 이력 조회
 * GET /api/owner/adminsettings/user/members/{memberOid}/login-history
 */
export async function getOwnerAdminsettingsUserMembersMemberOidLoginHistoryApi(
  data: GetOwnerAdminsettingsUserMembersMemberOidLoginHistoryApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.get(`/api/owner/adminsettings/user/members/${data.memberOid}/login-history`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

/**
 * 회원 목록 엑셀 다운로드
 * GET /api/owner/adminsettings/user/excel-download
 */
export async function getOwnerAdminsettingsUserExcelDownloadApi(
  data: GetOwnerAdminsettingsUserExcelDownloadApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  params: data,
  
  
};
 
const res = await baseApi.get(`/api/owner/adminsettings/user/excel-download`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

/**
 * 회원 다중 삭제
 * DELETE /api/owner/adminsettings/user/members
 */
export async function deleteOwnerAdminsettingsUserMembersApi(
  data: DeleteOwnerAdminsettingsUserMembersApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.delete(
  `/api/owner/adminsettings/user/members`,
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

import { PutOwnerAdminsettingsUserMembersMemberOidApiForm, GetOwnerAdminsettingsUserConfigAuthWayApiForm, PutOwnerAdminsettingsUserConfigAuthWayApiForm, PatchOwnerAdminsettingsUserMembersMemberOidRestoreApiForm, GetOwnerAdminsettingsUserSearchApiForm, GetOwnerAdminsettingsUserMembersMemberOidLoginHistoryApiForm, GetOwnerAdminsettingsUserExcelDownloadApiForm, DeleteOwnerAdminsettingsUserMembersApiForm } from './interface/관리자회원정보관리';
