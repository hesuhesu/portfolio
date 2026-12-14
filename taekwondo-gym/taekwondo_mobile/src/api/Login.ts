import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';

const url = 'api/v1/';

export async function postV1AuthAmLoginApi(
  login_id: string,
  login_pw: string,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(
      `${url}/auth-am/login`,
      { login_id: login_id, login_pw: login_pw },
      {
        withCredentials: true,
      },
    );
  } catch (err: any) {
    return err?.response;
  }
}

export async function postV1AuthLoginApi(
  login_id: string,
  login_pw: string,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(
      `${url}/auth/login`,
      { login_id: login_id, login_pw: login_pw },
      {
        withCredentials: true,
      },
    );
  } catch (err: any) {
    return err?.response;
  }
}

export async function reissueApi(): Promise<DefaultResType> {
  try {
    return await baseApi.post(
      url + 'reissue',
      {},
      {
        withCredentials: true,
        headers: {
          skipAuth: true, // 🔸 Authorization 헤더 생략
        },
      },
    );
  } catch (err: any) {
    return err?.response;
  }
}
