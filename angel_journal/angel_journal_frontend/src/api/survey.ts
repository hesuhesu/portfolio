import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';
import {
  GetSurveyListApiForm,
  PatchSurveyOidLinkApiForm,
  PostSurveyApiForm,
  PostSurveyOidAnswerApiForm,
} from '../interface/survey';

const url = '/api/survey';

// 링크(UUID)로 조회
export async function getSurveyApi(link: string): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}?link=${link}`);
  } catch (err: any) {
    return err?.response;
  }
}

// 설문 서식 목록 조회
export async function getSurveyListApi(
  data: GetSurveyListApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/list`, {
      params: data,
    });
  } catch (err: any) {
    return err?.response;
  }
}

// 설문 응답
export async function postSurveyOidAnswerApi(
  data: PostSurveyOidAnswerApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/${data.oid}/answer`, data);
  } catch (err: any) {
    return err?.response;
  }
}

// 설문 서식 삭제
export async function deleteSurveyApi({
  oid,
  schoolOid,
}: {
  oid: string;
  schoolOid: number | null;
}): Promise<DefaultResType> {
  try {
    return await baseApi.delete(`${url}?oid=${oid}&schoolOid=${schoolOid}`);
  } catch (err: any) {
    return err?.response;
  }
}

// 설문 응답 통계 조회
export async function getSurveyOidStatisticApi(
  oid: number | null,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/${oid}/statistic`);
  } catch (err: any) {
    return err?.response;
  }
}

// 링크(UUID) 업데이트
export async function patchSurveyOidLinkApi(
  data: PatchSurveyOidLinkApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.patch(`${url}/${data?.oid}/link`, data);
  } catch (err: any) {
    return err?.response;
  }
}

// 설문 서식 생성
export async function postSurveyApi(
  data: PostSurveyApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(url, data);
  } catch (err: any) {
    return err?.response;
  }
}
