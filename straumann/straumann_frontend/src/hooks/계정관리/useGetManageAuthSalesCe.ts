import { useQuery } from '@tanstack/react-query';
import { getManageAuthSalesCeApi } from '../../apis/계정관리';
import { GetManageAuthSalesCeForm } from '../../interfaces/계정관리';

export const useGetManageAuthSalesCe = (enabled: boolean = true) => {
  return useQuery({
    queryKey: ['getManageAuthSalesCe'],
    queryFn: () => getManageAuthSalesCeApi(),
    enabled,
    select: (data) => (data?.data?.result ?? []) as GetManageAuthSalesCeForm,
  });
};
