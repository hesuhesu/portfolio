import { DefaultResType } from '../../common/types/response';
import { TermsAgreeRequest } from '../../common/component/terms/types';
import { baseApi } from '../../common/utils/axiosConfig';

const url = 'api/user/';

// 약관 체크 조회
export async function getTermsCheckApi(): Promise<DefaultResType> {
  try {
    return await baseApi.get(url + 'terms/check', {});
  } catch (err: any) {
    return err?.response;
  }
}

// 클라이언트 정보 조회 (IP)
export async function getTermsClientInfoApi(): Promise<DefaultResType> {
  try {
    return await baseApi.get(url + 'terms/client-info', {});
  } catch (err: any) {
    return err?.response;
  }
}

// 약관 동의 POST (프론트엔드 전자서명)
export async function postTermsAgreeApi(
  termsId: number,
  data: TermsAgreeRequest,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(url + `terms/agree/${termsId}`, data);
  } catch (err: any) {
    return err?.response;
  }
}
