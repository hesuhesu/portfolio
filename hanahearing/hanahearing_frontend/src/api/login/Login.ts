import { DefaultResType } from '../../common/types/response';
import { baseApi } from '../../common/utils/axiosConfig';
import { reissueAccessToken } from '../../common/utils/authTokenRefresh';
import { LoginApiForm } from '../../page/login/interface/login';

const url = 'api/auth/';

export async function postAuthloginApi(
  data: LoginApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(url + 'login', data, {
      withCredentials: true,
    });
  } catch (err: any) {
    return err?.response;
  }
}

export async function postAuthReissueApi(): Promise<DefaultResType> {
  try {
    await reissueAccessToken(baseApi);
    return {
      data: {
        code: '0000',
        result: {
          accessToken: localStorage.getItem('hanahearing_accessToken'),
        },
      },
    } as DefaultResType;
  } catch (err: any) {
    return err?.response;
  }
}
