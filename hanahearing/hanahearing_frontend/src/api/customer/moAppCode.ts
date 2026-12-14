import { DefaultResType } from '../../common/types/response';
import { baseApi } from '../../common/utils/axiosConfig';
import {
  IssueMoAppCodeResponse,
  IssueMoAppOtpResponse,
} from '../../page/customer/detail/left/default/interface';

const url = 'api/customer';

/** 모바일 앱코드 발급 — 고객당 1건, 있으면 기존 코드 반환 */
export async function postCustomerCustomerIdMoAppCodeApi(
  customerId: number,
): Promise<DefaultResType<IssueMoAppCodeResponse>> {
  try {
    return await baseApi.post(`${url}/${customerId}/mo-app-code`);
  } catch (err: unknown) {
    return (err as { response?: DefaultResType<IssueMoAppCodeResponse> })
      ?.response;
  }
}

/** 모바일 OTP 발급 — 직원 화면 표시 후 구두 전달 */
export async function postCustomerCustomerIdMoAppCodeOtpApi(
  customerId: number,
): Promise<DefaultResType<IssueMoAppOtpResponse>> {
  try {
    return await baseApi.post(`${url}/${customerId}/mo-app-code/otp`);
  } catch (err: unknown) {
    return (err as { response?: DefaultResType<IssueMoAppOtpResponse> })
      ?.response;
  }
}
