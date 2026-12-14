import axios from 'axios';
import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';

const url = '/api/auth';

export async function postKakaoCallbackApi(
  data: string,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/signInWithKakao`, {
      authorizationCode: data,
    });
  } catch (err: any) {
    return err?.response;
  }
}

export async function postSignUpWithKakaoApi({
  uname,
  uphone,
  accessToken,
}: {
  uname: string;
  uphone: string;
  accessToken: string;
}): Promise<DefaultResType> {
  try {
    return await axios.post(
      `${import.meta.env.VITE_SERVER_URL}${url}/signUpWithKakao`,
      { uname: uname, uphone: uphone },
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      },
    );
  } catch (err: any) {
    return err?.response;
  }
}

// 체험하기 토큰 발급
export async function postSignInForTestApi(): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/signInForTest`);
  } catch (err: any) {
    return err?.response;
  }
}
