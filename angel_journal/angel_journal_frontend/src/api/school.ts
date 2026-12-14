import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';
import {
  GetSchoolSchoolOidAffiliationApiForm,
  GetSchoolSchoolOidClassApiForm,
  GetSchoolSchoolOidGradeApiForm,
  GetSchoolSchoolOidMemberApiForm,
  GetSchoolSchoolOidStudentApiForm,
  GetSchoolSchoolOidWorkerApiForm,
  GetSchoolSearchApiForm,
  PostSchoolSelectApiForm,
} from '../interface/school';

const url = '/api/school';

// 특정 학교 소속 교직원 조회
export async function getSchoolSchoolOidWorkerApi(
  data: GetSchoolSchoolOidWorkerApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/${data?.schoolOid}/worker`, {
      params: data,
    });
  } catch (err: any) {
    return err?.response;
  }
}

// 특정 반 학생 조회
export async function getSchoolSchoolOidStudentApi(
  data: GetSchoolSchoolOidStudentApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/${data?.schoolOid}/student`, {
      params: data,
    });
  } catch (err: any) {
    return err?.response;
  }
}

// 특정 학교 소속 인원 검색
export async function getSchoolSchoolOidMemberApi(
  data: GetSchoolSchoolOidMemberApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/${data?.schoolOid}/member`, {
      params: data,
    });
  } catch (err: any) {
    return err?.response;
  }
}

// 학교 학년 목록 조회
export async function getSchoooSchoolOidGradeApi(
  data: GetSchoolSchoolOidGradeApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/${data?.schoolOid}/grade`, {
      params: data,
    });
  } catch (err: any) {
    return err?.response;
  }
}

// 학교 반 목록 조회
export async function getSchoooSchoolOidClassApi(
  data: GetSchoolSchoolOidClassApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/${data?.schoolOid}/class`, {
      params: data,
    });
  } catch (err: any) {
    return err?.response;
  }
}

// 학교 소속(학년-반 조합) 목록 조회
export async function getSchoooSchoolOidAffiliationApi(
  data: GetSchoolSchoolOidAffiliationApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/${data?.schoolOid}/affiliation`, {
      params: data,
    });
  } catch (err: any) {
    return err?.response;
  }
}

// 학교 검색(페이지네이션)
export async function getSchoolSearchApi(
  data: GetSchoolSearchApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/search`, {
      params: data,
    });
  } catch (err: any) {
    return err?.response;
  }
}

// 학교 선택 관련 처리
export async function postSchoolSelectApi(
  data: PostSchoolSelectApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/select`, data);
  } catch (err: any) {
    return err?.response;
  }
}

// 특정 학교 정보 조회
export async function getSchoolApi(
  oid: number | null,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/${oid}`);
  } catch (err: any) {
    return err?.response;
  }
}
