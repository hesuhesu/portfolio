import { useQuery } from '@tanstack/react-query';
import { getCustomerUploadSampleApi } from '../../../../api/customer/upload';

export const useGetCustomerUploadSample = () => {
  return useQuery({
    queryKey: ['getCustomerUploadSample'],
    queryFn: () => getCustomerUploadSampleApi(),
    enabled: false,
  });
};
