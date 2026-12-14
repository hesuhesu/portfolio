import { useQuery } from '@tanstack/react-query';
import { getManageAuthSalesApi } from '../../apis/계정관리';
import { GetManageAuthSalesApiForm } from '../../interfaces/계정관리';

export const useGetManageAuthSales = (data: GetManageAuthSalesApiForm) => {
  return useQuery({
    queryKey: ['getManageAuthSales', data],
    queryFn: () => getManageAuthSalesApi(data),
    enabled: !!data?.size && !!data?.page,
    select: (data) => data?.data?.result ?? [],
    // meta: { showSpinner: false },
  });
};
