import { useQuery } from '@tanstack/react-query';
import { GetCustomerChargeFranchiseIdApiForm } from '../interface/index';
import { getCustomerChargeFranchiseIdApi } from '../../../../../../api/customer';

export const useGetCustomerChargeFranchiseId = (
  data: GetCustomerChargeFranchiseIdApiForm,
) => {
  return useQuery({
    queryKey: ['getCustomerChargeFranchiseId', data],
    queryFn: () => getCustomerChargeFranchiseIdApi(data),
    enabled: !!data?.franchiseId,
    select: (data) => data?.data?.result ?? [],
  });
};
