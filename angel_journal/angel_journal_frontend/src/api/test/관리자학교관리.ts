
import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';
import { handleBlob } from './util/blob';

/**
 * 회원정보 수정
 * PUT /api/owner/adminsettings/school/schools/{schoolOid}
 */
export async function putOwnerAdminsettingsSchoolSchoolsSchoolOidApi(
  data: PutOwnerAdminsettingsSchoolSchoolsSchoolOidApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.put(
  `/api/owner/adminsettings/school/schools/${data.schoolOid}`,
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
 * 학교 추가
 * POST /api/owner/adminsettings/school/saveSchool
 */
export async function postOwnerAdminsettingsSchoolSaveSchoolApi(
  data: PostOwnerAdminsettingsSchoolSaveSchoolApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.post(
  `/api/owner/adminsettings/school/saveSchool`,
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
 * 학교 등록 신청 - 반려 (관리자용)
 * POST /api/owner/adminsettings/school/deny-waiting
 */
export async function postOwnerAdminsettingsSchoolDenyWaitingApi(
  data: PostOwnerAdminsettingsSchoolDenyWaitingApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.post(
  `/api/owner/adminsettings/school/deny-waiting`,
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
 * 학교 등록 신청 - 승인 (관리자용)
 * POST /api/owner/adminsettings/school/allow-waiting
 */
export async function postOwnerAdminsettingsSchoolAllowWaitingApi(
  data: PostOwnerAdminsettingsSchoolAllowWaitingApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.post(
  `/api/owner/adminsettings/school/allow-waiting`,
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
 * 학교 상세정보 조회
 * GET /api/owner/adminsettings/school/{schoolOid}
 */
export async function getOwnerAdminsettingsSchoolSchoolOidApi(
  data: GetOwnerAdminsettingsSchoolSchoolOidApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.get(`/api/owner/adminsettings/school/${data.schoolOid}`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

/**
 * 학교 등록 신청 목록 조회 (관리자용)
 * GET /api/owner/adminsettings/school/waiting
 */
export async function getOwnerAdminsettingsSchoolWaitingApi(
  data: GetOwnerAdminsettingsSchoolWaitingApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  params: data,
  
  
};
 
const res = await baseApi.get(`/api/owner/adminsettings/school/waiting`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

/**
 * 학교 검색
 * GET /api/owner/adminsettings/school/search
 */
export async function getOwnerAdminsettingsSchoolSearchApi(
  data: GetOwnerAdminsettingsSchoolSearchApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  params: data,
  
  
};
 
const res = await baseApi.get(`/api/owner/adminsettings/school/search`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

import { PutOwnerAdminsettingsSchoolSchoolsSchoolOidApiForm, PostOwnerAdminsettingsSchoolSaveSchoolApiForm, PostOwnerAdminsettingsSchoolDenyWaitingApiForm, PostOwnerAdminsettingsSchoolAllowWaitingApiForm, GetOwnerAdminsettingsSchoolSchoolOidApiForm, GetOwnerAdminsettingsSchoolWaitingApiForm, GetOwnerAdminsettingsSchoolSearchApiForm } from './interface/관리자학교관리';
