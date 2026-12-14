import { useQuery } from '@tanstack/react-query';
import { GetCustomerApiForm } from '../interface';
import { getCustomerApi } from '../../../../api/customer';

export type UseGetCustomerOptions = {
  /** false이면 목록 API를 호출하지 않음 (예: 고객조회 Drawer가 닫혀 있을 때) */
  enabled?: boolean;
};

export const useGetCustomer = (
  data: GetCustomerApiForm,
  options?: UseGetCustomerOptions,
) => {
  const { term, ...params } = data;
  return useQuery({
    queryKey: ['getCustomer', data],
    queryFn: () =>
      getCustomerApi({
        ...params,
        isActive: String(data?.isActive),
        ...(term === true ? { term: true } : {}),
      }),
    enabled: (options?.enabled ?? true) && !!data?.franchiseId,
    select: (data) => data?.data?.result ?? [],
  });
};
