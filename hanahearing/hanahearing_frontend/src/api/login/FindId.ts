import { DefaultResType } from '../../common/types/response';
import { baseApi } from '../../common/utils/axiosConfig';

const url = 'api/user/';

export async function authCodeSendMissingApi(
  data: string,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(url + `auth-code/send/missing/${data}`, {});
  } catch (err: any) {
    return err?.response;
  }
}

export async function authCodeFindeApi(data: string): Promise<DefaultResType> {
  try {
    return await baseApi.post(url + `auth-code/find/${data}`, data);
  } catch (err: any) {
    return err?.response;
  }
}
