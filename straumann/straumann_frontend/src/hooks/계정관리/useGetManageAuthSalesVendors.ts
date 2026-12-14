import { useQuery } from '@tanstack/react-query';
import { getManageAuthSalesVendorsApi } from '../../apis/계정관리';
import { GetManageAuthSalesVendorsApiForm } from '../../interfaces/계정관리';

export const useGetManageAuthSalesVendors = (
  data: GetManageAuthSalesVendorsApiForm,
) => {
  return useQuery({
    queryKey: ['getManageAuthSalesVendors', data],
    queryFn: () => getManageAuthSalesVendorsApi(data),
    enabled: !!data?.sgrp,
    select: (data) => data?.data?.result ?? [],
    // meta: { showSpinner: false },
  });
};
