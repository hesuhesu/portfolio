import { useMutation } from '@tanstack/react-query';
import { postFranchiseApi } from '../../../../api/franchise/main';
import { FranchiseForm } from '../../interface/main';

export const usePostFranchise = () => {
  return useMutation({
    mutationFn: (data: FranchiseForm) => postFranchiseApi(data),
  });
};
