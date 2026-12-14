import { useQuery } from '@tanstack/react-query';
import { getStatMarginFranchiseApi } from '../../../../api/statistics';
import { GetStatMarginFranchiseApiForm } from '../../../statistics/interface/sales_revenue';

export const useGetStatMarginFranchise = (
  data: GetStatMarginFranchiseApiForm,
) => {
  return useQuery({
    queryKey: ['getStatMarginFranchise', data],
    queryFn: () => getStatMarginFranchiseApi(data),
    enabled: !!data?.franchiseId,
    select: (data) => data?.data?.result ?? [],
  });
};
