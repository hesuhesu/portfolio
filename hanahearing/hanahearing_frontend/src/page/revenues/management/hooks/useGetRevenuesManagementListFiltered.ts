import { useQuery } from '@tanstack/react-query';
import { DefaultResType } from '../../../../common/types/response';
import { useSearchParams } from 'react-router-dom';
import { getRevenuesManagementListFilteredApi } from '../../../../api/revenues/management';
import {
  RevenuesManagementDetailMapType,
  RevenuesManagementListSearchParamType,
} from '../../interface/management';

export default function useGetRevenuesManagementListFiltered(
  param: RevenuesManagementListSearchParamType,
) {
  const [urlSearchParams] = useSearchParams();
  const p = urlSearchParams.get('page');
  const pageNo = p && !isNaN(Number(p)) ? Number(p) : 1;

  const { data, error } = useQuery<
    DefaultResType<RevenuesManagementDetailMapType>,
    Error,
    RevenuesManagementDetailMapType
  >({
    queryFn: () =>
      getRevenuesManagementListFilteredApi({ ...param, page: pageNo }),
    queryKey: ['getRevenuesManagementListFiltered', param, pageNo],
    select: (res) => res.data.result,
    enabled: param.franchiseId !== 0,
  });

  return { data, error, pageNo };
}
