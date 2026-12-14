import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';
import {
  GetMedicalSurveyWaitingApiForm,
  PostMedicalSurveyApiForm,
} from '../interface/medical-survey';

const url = '/api/medical-survey';

// 문진표 조회
export async function getMedicalSurveyMedicalSurveyOidApi(
  medicalSurveyOid: number | null,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/${medicalSurveyOid}`, {
      params: { medicalSurveyOid },
    });
  } catch (err: any) {
    return err?.response;
  }
}

// 진료 대기자 목록
export async function getMedicalSurveyWaitingApi(
  data: GetMedicalSurveyWaitingApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/waiting`, { params: data });
  } catch (err: any) {
    return err?.response;
  }
}

// 문진표 저장
export async function postMedicalSurveyApi(
  data: PostMedicalSurveyApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(url, data);
  } catch (err: any) {
    return err?.response;
  }
}

// 진료 대기 SSE 구독 해제
export async function postMedicalSurveyWaitingStreamDetachApi(
  subscriptionId: string,
  schoolOid: string,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(
      `${url}/waiting/stream/detach`,
      { subscriptionId },
      { headers: { schoolOid } },
    );
  } catch (err: any) {
    return err?.response;
  }
}

// 진료 대기 상태 수정
export async function putMedicalSurveyOidWaitingStateApi({
  oid,
  state,
}: {
  oid: number | null;
  state: number | null;
}): Promise<DefaultResType> {
  try {
    return await baseApi.put(`${url}/${oid}/waiting-state`, { state });
  } catch (err: any) {
    return err?.response;
  }
}
