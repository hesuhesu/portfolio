import { useQuery } from '@tanstack/react-query';
import { DefaultResType } from '../../../../common/types/response';
import { getRevenuesManagementDetailApi } from '../../../../api/revenues/management';
import { RevenuesManagementDetailType } from '../../interface/management';

export default function useGetRevenuesManagementDetail(param: number) {
  const { data, error } = useQuery<
    DefaultResType<RevenuesManagementDetailType>,
    Error,
    RevenuesManagementDetailType
  >({
    queryFn: () => getRevenuesManagementDetailApi(param),
    queryKey: ['getRevenuesManagementDetail', param],
    select: (res) => res.data.result,
    enabled: param !== 0,
  });

  return { data, error };
}
