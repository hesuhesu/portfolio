import { useMutation } from '@tanstack/react-query';
import { PostDepositSpendApiForm } from '../interface/deposit';
import { postDepositSpendApi } from '../../../api/deposit/deposit_management';

export const usePostDepositSpend = () => {
  return useMutation({
    mutationFn: (data: PostDepositSpendApiForm) => postDepositSpendApi(data),
  });
};
