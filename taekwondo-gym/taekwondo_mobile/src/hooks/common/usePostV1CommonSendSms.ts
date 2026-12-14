import { useMutation } from '@tanstack/react-query';
import { postV1CommonSendSmsApi } from '../../api/common';

export const usePostV1CommonSendSms = () => {
  return useMutation({
    mutationFn: ({sms_to, sms_se} : {sms_to: string; sms_se: string}) => postV1CommonSendSmsApi(sms_to, sms_se),
  });
};
