import { DefaultResType } from '../../common/types/response';
import { baseApi } from '../../common/utils/axiosConfig';
import {
  AuthCodeUpdateApiForm,
  GetUserValidateUserInfoApiForm,
} from '../../page/login/interface/find_password';

const url = 'api/user';

export async function authCodeSendMissingApi(
  data: string,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(url + `/auth-code/send/missing/${data}`, {});
  } catch (err: any) {
    return err?.response;
  }
}

export async function userAuthCodeUpdateApi(
  data: AuthCodeUpdateApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/auth-code/update`, data);
  } catch (err: any) {
    return err?.response;
  }
}

export async function getUserValidateUserInfoApi(
  data: GetUserValidateUserInfoApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/validateUserInfo`, { params: data });
  } catch (err: any) {
    return err?.response;
  }
}
