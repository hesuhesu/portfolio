import { useQuery, UseQueryResult } from '@tanstack/react-query';
import { getBillSpecDetailApi } from '../../../../api/bill/search';

export const useGetBillSpecDetail = (
  param: number,
): UseQueryResult<string[]> => {
  return useQuery({
    queryFn: () => getBillSpecDetailApi(param),
    queryKey: ['getBillSpecDetail', param],
    select: (data: any) => data?.data ?? [],
    enabled: param !== 0,
  });
};
