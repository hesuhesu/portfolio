
import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';
import { handleBlob } from './util/blob';

/**
 * 메인페이지 상단 배너 제목 수정
 * PUT /api/school/{schoolOid}/banner-title
 */
export async function putSchoolSchoolOidBannerTitleApi(
  data: PutSchoolSchoolOidBannerTitleApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.put(
  `/api/school/${data.schoolOid}/banner-title`,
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
 * 학교 선택 관련 처리
 * POST /api/school/select
 */
export async function postSchoolSelectApi(
  data: PostSchoolSelectApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.post(
  `/api/school/select`,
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
 * 특정 학교 소속 교직원 조회
 * GET /api/school/{schoolOid}/worker
 */
export async function getSchoolSchoolOidWorkerApi(
  data: GetSchoolSchoolOidWorkerApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  params: data,
  
  
};
 
const res = await baseApi.get(`/api/school/${data.schoolOid}/worker`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

/**
 * 특정 반 학생 조회
 * GET /api/school/{schoolOid}/student
 */
export async function getSchoolSchoolOidStudentApi(
  data: GetSchoolSchoolOidStudentApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  params: data,
  
  
};
 
const res = await baseApi.get(`/api/school/${data.schoolOid}/student`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

/**
 * 특정 학교 소속 인원 검색
 * GET /api/school/{schoolOid}/member
 */
export async function getSchoolSchoolOidMemberApi(
  data: GetSchoolSchoolOidMemberApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  params: data,
  
  
};
 
const res = await baseApi.get(`/api/school/${data.schoolOid}/member`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

/**
 * 학교 학년 목록 조회
 * GET /api/school/{schoolOid}/grade
 */
export async function getSchoolSchoolOidGradeApi(
  data: GetSchoolSchoolOidGradeApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  params: data,
  
  
};
 
const res = await baseApi.get(`/api/school/${data.schoolOid}/grade`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

/**
 * 학교 반 목록 조회
 * GET /api/school/{schoolOid}/class
 */
export async function getSchoolSchoolOidClassApi(
  data: GetSchoolSchoolOidClassApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  params: data,
  
  
};
 
const res = await baseApi.get(`/api/school/${data.schoolOid}/class`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

/**
 * 학교 소속(학년-반 조합) 목록 조회
 * GET /api/school/{schoolOid}/affiliation
 */
export async function getSchoolSchoolOidAffiliationApi(
  data: GetSchoolSchoolOidAffiliationApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  params: data,
  
  
};
 
const res = await baseApi.get(`/api/school/${data.schoolOid}/affiliation`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

/**
 * 특정 학교 정보 조회
 * GET /api/school/{oid}
 */
export async function getSchoolOidApi(
  data: GetSchoolOidApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.get(`/api/school/${data.oid}`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

/**
 * 학교 검색(페이지네이션)
 * GET /api/school/search
 */
export async function getSchoolSearchApi(
  data: GetSchoolSearchApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  params: data,
  
  
};
 
const res = await baseApi.get(`/api/school/search`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

import { PutSchoolSchoolOidBannerTitleApiForm, PostSchoolSelectApiForm, GetSchoolSchoolOidWorkerApiForm, GetSchoolSchoolOidStudentApiForm, GetSchoolSchoolOidMemberApiForm, GetSchoolSchoolOidGradeApiForm, GetSchoolSchoolOidClassApiForm, GetSchoolSchoolOidAffiliationApiForm, GetSchoolOidApiForm, GetSchoolSearchApiForm } from './interface/학교';
