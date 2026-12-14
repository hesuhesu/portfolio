import { DefaultResType } from '../common/types/response';
import { kioBaseApi } from '../common/utils/axiosConfig';
import {
  GetMedicalSurveyWaitingApiForm,
  PostMedicalSurveyApiForm,
} from '../interface/medical-survey';
import {
  GetSchoolSchoolOidClassApiForm,
  GetSchoolSchoolOidGradeApiForm,
  GetSchoolSchoolOidStudentApiForm,
  GetSchoolSchoolOidWorkerApiForm,
} from '../interface/school';

const url = '/api/commcode';

/**
 *
 * @param AS: 병설구분
 * @param BROWSER: 브라우저
 * @param COUNTRY: 국가
 * @param JB: 직업
 * @param REGION: 지역
 * @param SC: 증상계통
 * @param ST: 재고입력구분
 * @param TR: 처치코드
 * @param WK: 직원구분
 * @param WT: 직장구분
 * @returns
 */

// 특정 카테고리 공통목록 조회
export async function getCommcodeApi(
  category: string | null,
): Promise<DefaultResType> {
  try {
    return await kioBaseApi.get(url, {
      params: { category },
    });
  } catch (err: any) {
    return err?.response;
  }
}

const url2 = '/api/medical-survey';

// 문진표 질문관리 조회 by school_oid
export async function getAdminMedicalSurveyApi(
  schoolOid: number | null,
): Promise<DefaultResType> {
  try {
    return await kioBaseApi.get(url2, {
      params: { schoolOid },
    });
  } catch (err: any) {
    return err?.response;
  }
}

const url3 = '/api/school';

// 학교 학년 목록 조회
export async function getSchoooSchoolOidGradeApi(
  data: GetSchoolSchoolOidGradeApiForm,
): Promise<DefaultResType> {
  try {
    return await kioBaseApi.get(`${url3}/${data?.schoolOid}/grade`, {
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
    return await kioBaseApi.get(`${url3}/${data?.schoolOid}/class`, {
      params: data,
    });
  } catch (err: any) {
    return err?.response;
  }
}

// 특정 학교 소속 교직원 조회
export async function getSchoolSchoolOidWorkerApi(
  data: GetSchoolSchoolOidWorkerApiForm,
): Promise<DefaultResType> {
  try {
    return await kioBaseApi.get(`${url3}/${data?.schoolOid}/worker`, {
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
    return await kioBaseApi.get(`${url3}/${data?.schoolOid}/student`, {
      params: data,
    });
  } catch (err: any) {
    return err?.response;
  }
}

const url4 = '/api/medical-survey';

// 문진표 저장
export async function postMedicalSurveyApi(
  data: PostMedicalSurveyApiForm,
): Promise<DefaultResType> {
  try {
    return await kioBaseApi.post(url4, data);
  } catch (err: any) {
    return err?.response;
  }
}

// 진료 대기자 목록
export async function getMedicalSurveyWaitingApi(
  data: GetMedicalSurveyWaitingApiForm,
): Promise<DefaultResType> {
  return await kioBaseApi.get(`${url4}/waiting`, { params: data });
}
