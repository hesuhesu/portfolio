import { useQuery } from '@tanstack/react-query';
import { GetSmsCustomerListFranchiseIdApiForm } from '../../../sms/interface/index';
import { getSmsCustomerListFranchiseIdApi } from '../../../../api/sms/sms';

export const useGetSmsCustomerListFranchiseId = (
  data: GetSmsCustomerListFranchiseIdApiForm,
) => {
  return useQuery({
    queryKey: ['getSmsCustomerListFranchiseId', data],
    queryFn: () => getSmsCustomerListFranchiseIdApi(data),
    enabled: !!data?.franchiseId,
    select: (data) => data?.data?.result ?? [],
  });
};
