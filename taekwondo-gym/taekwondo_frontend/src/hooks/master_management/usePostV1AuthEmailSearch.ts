import { useMutation } from '@tanstack/react-query';
import { postV1AuthEmailSearchApi } from '../../api/master_management';

export const usePostV1AuthEmailSearch = () => {  
  return useMutation({
    mutationFn: ({sms_to, sms_se, sms_cert_cd} : {sms_to: string; sms_se: string; sms_cert_cd: string}) => postV1AuthEmailSearchApi(sms_to, sms_se, sms_cert_cd),
  });
};
