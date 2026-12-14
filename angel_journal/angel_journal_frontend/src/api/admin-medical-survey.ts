import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';
import {
  PatchAdminMedicalSurveyApiOidForm,
  PostAdminMedicalSurveyApiForm,
} from '../interface/admin-medical-survey';

const url = '/api/medical-survey';

// 문진표 질문관리 조회 by school_oid
export async function getAdminMedicalSurveyApi(
  schoolOid: number | null,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(url, {
      params: { schoolOid },
    });
  } catch (err: any) {
    return err?.response;
  }
}

// 문진표 질문관리 수정
export async function patchAdminMedicalSurveyOidApi(
  data: PatchAdminMedicalSurveyApiOidForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.patch(`${url}/${data.oid}`, data);
  } catch (err: any) {
    return err?.response;
  }
}

// 문진표 질문관리 생성
export async function postAdminMedicalSurveyApi(
  data: PostAdminMedicalSurveyApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(url, data);
  } catch (err: any) {
    return err?.response;
  }
}
