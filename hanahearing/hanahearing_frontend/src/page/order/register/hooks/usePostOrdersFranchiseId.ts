import { useMutation } from '@tanstack/react-query';
import { postOrdersFranchiseIdApi } from '../../../../api/order/orderManagementController';
import { PostOrdersFranchiseIdApiForm } from '../../interface/register';

export const usePostOrdersFranchiseId = () => {
  return useMutation({
    mutationFn: ({
      franchiseId,
      data,
    }: {
      franchiseId: number | null;
      data: PostOrdersFranchiseIdApiForm;
    }) => postOrdersFranchiseIdApi(franchiseId, data),
  });
};
