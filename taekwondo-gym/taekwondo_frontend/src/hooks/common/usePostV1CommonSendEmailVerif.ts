import { useMutation } from '@tanstack/react-query';
import { postV1CommonSendEmailVerifApi } from '../../api/common';

export const usePostV1CommonSendEmailVerif = () => {
  return useMutation({
    mutationFn: ({eml_to, eml_cert_cd, eml_se} : {eml_to: string; eml_cert_cd: string; eml_se: string}) => postV1CommonSendEmailVerifApi(eml_to, eml_cert_cd, eml_se),
  });
};
