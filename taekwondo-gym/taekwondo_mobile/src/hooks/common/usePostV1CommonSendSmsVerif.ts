import { useMutation } from '@tanstack/react-query';
import { postV1CommonSendSmsVerifApi } from '../../api/common';

export const usePostV1CommonSendSmsVerif = () => {
  return useMutation({
    mutationFn: ({sms_to, sms_cert_cd, sms_se} : {sms_to: string; sms_cert_cd:string; sms_se: string}) => postV1CommonSendSmsVerifApi(sms_to, sms_cert_cd, sms_se),
  });
};
