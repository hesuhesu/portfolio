import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postTermsAgreeApi } from '../../../api/user/terms';
import { TermsAgreeRequest } from '../../component/terms/types';

interface PostTermsAgreeParams {
  termsId: number;
  data: TermsAgreeRequest;
}

export const usePostTermsAgree = () => {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: ({ termsId, data }: PostTermsAgreeParams) =>
      postTermsAgreeApi(termsId, data),
    onSuccess: (res) => {
      if (res?.data?.code === '0000') {
        qc.invalidateQueries({
          queryKey: ['getTermsCheck'],
        });
      }
    },
  });
};
