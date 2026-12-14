import { useMutation } from '@tanstack/react-query';
import { postV1CommonSendEmailApi } from '../../api/common';

export const usePostV1CommonSendEmail = () => {
  return useMutation({
    mutationFn: ({eml_to, eml_se} : {eml_to: string; eml_se: string}) => postV1CommonSendEmailApi(eml_to, eml_se),
  });
};
