import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';

const url = '/api/sms-verification';

// SMS 인증 요청
export async function postSmsVerificationApi({
  phoneNumber,
  code,
}: {
  phoneNumber: string;
  code: string;
}): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}`, {
      phoneNumber: phoneNumber,
      code: code,
    });
  } catch (err: any) {
    return err?.response;
  }
}

// SMS 인증 코드 요청
export async function postSmsVerificationCodeApi(
  phoneNumber: string,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/code`, {
      phoneNumber,
    });
  } catch (err: any) {
    return err?.response;
  }
}
