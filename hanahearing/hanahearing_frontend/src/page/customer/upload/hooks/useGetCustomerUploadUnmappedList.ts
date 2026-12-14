import { useQuery } from '@tanstack/react-query';
import { getCustomerUploadUnmappedListApi } from '../../../../api/customer/upload';
import { GetCustomerUploadUnmappedListApiForm } from '../interfaces';

export const useGetCustomerUploadUnmappedList = (
  data: GetCustomerUploadUnmappedListApiForm,
) => {
  return useQuery({
    queryKey: ['getCustomerUploadUnmappedList', data],
    queryFn: () => getCustomerUploadUnmappedListApi(data),
    enabled: !!data?.franchiseId,
    select: (data) => data?.data?.result ?? [],
  });
};
