import { useQuery } from '@tanstack/react-query';
import { getAlertListApi } from '../../api/common/alert';

export const useGetAlertList = (pageNo: number) => {
  return useQuery({
    queryKey: ['getAlertList', pageNo],
    queryFn: () => getAlertListApi(pageNo),
    enabled: !!pageNo,
    select: (data) => data?.data?.result ?? [],
  });
};
