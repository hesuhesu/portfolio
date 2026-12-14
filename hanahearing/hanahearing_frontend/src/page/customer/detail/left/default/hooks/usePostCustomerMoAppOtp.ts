import { useMutation } from '@tanstack/react-query';
import { postCustomerCustomerIdMoAppCodeOtpApi } from '../../../../../../api/customer/moAppCode';
import { IssueMoAppOtpResponse } from '../interface';

/** 모바일 OTP 발급 — 성공 시 result를 onSuccess 콜백으로 전달 */
export const usePostCustomerMoAppOtp = (
  customerId: number,
  onIssued: (result: IssueMoAppOtpResponse) => void,
  onError: (message: string) => void,
) =>
  useMutation({
    mutationFn: () => postCustomerCustomerIdMoAppCodeOtpApi(customerId),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.data?.result) {
        onIssued(res.data.result);
        return;
      }
      onError(res?.data?.message ?? 'OTP 발급에 실패했습니다.');
    },
    onError: () => {
      onError('OTP 발급에 실패했습니다.');
    },
  });
