import { useMutation, useQueryClient } from '@tanstack/react-query';
import { putFranchiseFranchiseIdApi } from '../../../../api/franchise/main';
import { FranchiseForm } from '../../interface/main';

export const usePutFranchiseFranchiseId = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: FranchiseForm) => putFranchiseFranchiseIdApi(data),
    onSuccess: (res, variables) => {
      if (String(res?.data?.code) === '0000') {
        qc.invalidateQueries({
          queryKey: ['getFranchiseFranchiseId', variables.franchiseId],
        });
        return;
      }
    },
    onError: (error) => {
      console.error('Error:', error);
    },
  });
};
