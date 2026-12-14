import { useQuery } from '@tanstack/react-query';
import { getCustomerUploadFileHistoryIdApi } from '../../../../api/customer/upload';

export const useGetCustomerUploadFileHistoryId = (historyId: number | null) => {
  return useQuery({
    queryKey: ['getCustomerUploadFileHistoryId', historyId],
    queryFn: () => getCustomerUploadFileHistoryIdApi(historyId),
    enabled: !!historyId,
  });
};
