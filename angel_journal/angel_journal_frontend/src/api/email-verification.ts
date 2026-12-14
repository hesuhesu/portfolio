import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';

const url = '/api/email-verification';

// 이메일 인증 요청
export async function postEmailVerificationApi({
  email,
  code,
}: {
  email: string;
  code: string;
}): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}`, {
      email: email,
      code: code,
    });
  } catch (err: any) {
    return err?.response;
  }
}

// 이메일 인증 코드 요청
export async function postEmailVerificationCodeApi(
  email: string,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/code`, {
      email,
    });
  } catch (err: any) {
    return err?.response;
  }
}
