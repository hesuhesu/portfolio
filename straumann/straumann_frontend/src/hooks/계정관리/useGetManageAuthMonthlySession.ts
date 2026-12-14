import { useQuery } from '@tanstack/react-query';
import { getManageAuthMonthlySessionApi } from '../../apis/계정관리';
import { GetManageAuthMonthlySessionApiForm } from '../../interfaces/계정관리';

export const useGetManageAuthMonthlySession = (
  data?: GetManageAuthMonthlySessionApiForm,
) => {
  return useQuery({
    queryKey: ['getManageAuthMonthlySession', data],
    queryFn: () => getManageAuthMonthlySessionApi(data),
    enabled: true,
    select: (data) => data?.data?.result ?? [],
  });
};
