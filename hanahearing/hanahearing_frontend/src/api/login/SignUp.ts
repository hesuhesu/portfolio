import { DefaultResType } from '../../common/types/response';
import { baseApi } from '../../common/utils/axiosConfig';
import { SignUpApiForm } from '../../page/login/interface/sign_up';

const url = 'api/user/';

export async function findTermApi(): Promise<DefaultResType> {
  try {
    return await baseApi.get(url + 'find-terms', {});
  } catch (err: any) {
    return err?.response;
  }
}

export async function checkIdApi(loginId: string): Promise<DefaultResType> {
  try {
    return await baseApi.get(url + 'check-id', {
      params: { loginId: loginId },
    });
  } catch (err: any) {
    return err?.response;
  }
}

export async function checkEmailApi(data: string): Promise<DefaultResType> {
  try {
    return await baseApi.get(url + 'check-email', { params: data });
  } catch (err: any) {
    return err?.response;
  }
}

export async function authCodeSendMissingApi(
  email: string,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(url + `auth-code/send/missing/${email}`, {});
  } catch (err: any) {
    return err?.response;
  }
}

export async function authCodeSendJoinApi(
  email: string,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(url + `auth-code/send/join/${email}`, {});
  } catch (err: any) {
    return err?.response;
  }
}

export async function authCodeVerifyApi(
  email: string,
  authCode: string,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(url + `auth-code/verify/${email}`, {
      params: { code: authCode },
    });
  } catch (err: any) {
    return err?.response;
  }
}

export async function signUpApi(data: SignUpApiForm): Promise<DefaultResType> {
  try {
    return await baseApi.post(url + 'signup', data);
  } catch (err: any) {
    return err?.response;
  }
}

// 비인증 클라이언트 정보 조회 (회원가입용)
export async function getAuthClientInfoApi(): Promise<DefaultResType> {
  try {
    return await baseApi.get('api/auth/client-info', {});
  } catch (err: any) {
    return err?.response;
  }
}
