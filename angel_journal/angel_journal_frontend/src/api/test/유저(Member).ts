
import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';
import { handleBlob } from './util/blob';

/**
 * 소속 학교 추가
 * POST /api/member/{oid}/school
 */
export async function postMemberOidSchoolApi(
  data: PostMemberOidSchoolApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.post(
  `/api/member/${data.oid}/school`,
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
 * 소속 학교 정보 수정
 * PATCH /api/member/{oid}/school
 */
export async function patchMemberOidSchoolApi(
  data: PatchMemberOidSchoolApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.patch(
  `/api/member/${data.oid}/school`,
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
 * 학교 대기 처리(떠나기)
 * POST /api/member/{oid}/school/out
 */
export async function postMemberOidSchoolOutApi(
  data: PostMemberOidSchoolOutApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.post(
  `/api/member/${data.oid}/school/out`,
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
 * 천사일지 사용 해체
 * POST /api/member/{oid}/quit
 */
export async function postMemberOidQuitApi(
  data: PostMemberOidQuitApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.post(
  `/api/member/${data.oid}/quit`,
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
 * 로그아웃
 * POST /api/member/sign-out
 */
export async function postMemberSignOutApi(

): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.post(`/api/member/sign-out`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

/**
 * 내 정보 조회
 * GET /api/member/{oid}
 */
export async function getMemberOidApi(
  data: GetMemberOidApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.get(`/api/member/${data.oid}`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

/**
 * 유저 정보 수정
 * PATCH /api/member/{oid}
 */
export async function patchMemberOidApi(
  data: PatchMemberOidApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.patch(
  `/api/member/${data.oid}`,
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
 * [OWNER 전용] 회원 관리자 메모 수정
 * PATCH /api/member/{oid}/admin-memo
 */
export async function patchMemberOidAdminMemoApi(
  data: PatchMemberOidAdminMemoApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.patch(
  `/api/member/${data.oid}/admin-memo`,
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
 * [OWNER 전용] 회원 비밀번호 초기화
 * PATCH /api/member/password-reset
 */
export async function patchMemberPasswordResetApi(
  data: PatchMemberPasswordResetApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.patch(
  `/api/member/password-reset`,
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
 * 내 로그인 기록
 * GET /api/member/{oid}/login-log
 */
export async function getMemberOidLoginLogApi(
  data: GetMemberOidLoginLogApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  params: data,
  
  
};
 
const res = await baseApi.get(`/api/member/${data.oid}/login-log`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

import { PostMemberOidSchoolApiForm, PatchMemberOidSchoolApiForm, PostMemberOidSchoolOutApiForm, PostMemberOidQuitApiForm, PostMemberSignOutApiForm, GetMemberOidApiForm, PatchMemberOidApiForm, PatchMemberOidAdminMemoApiForm, PatchMemberPasswordResetApiForm, GetMemberOidLoginLogApiForm } from './interface/유저(Member)';
