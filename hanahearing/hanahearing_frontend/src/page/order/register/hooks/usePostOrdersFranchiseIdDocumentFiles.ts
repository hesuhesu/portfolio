import { useMutation } from '@tanstack/react-query';
import { postOrdersFranchiseIdDocumentFilesApi } from '../../../../api/order/orderManagementController';

export const usePostOrdersFranchiseIdDocumnetFiles = () => {
  return useMutation({
    mutationFn: ({ franchiseId, data }: { franchiseId: number; data: any }) =>
      postOrdersFranchiseIdDocumentFilesApi(franchiseId, data),
  });
};
