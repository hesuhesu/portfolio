import { useQuery } from '@tanstack/react-query';
import { getContractTotalApi } from '../../apis/계약';
import { useVendorQueryEnabled } from '../../common/hooks/useVendorQueryEnabled';
import { GetContractTotalApiForm } from '../../interfaces/계약';

export const useGetContractTotal = (data: GetContractTotalApiForm) => {
  const vendorQueryEnabled = useVendorQueryEnabled(data?.code);

  return useQuery({
    queryKey: ['getContractTotal', data],
    queryFn: () => getContractTotalApi(data),
    enabled: vendorQueryEnabled,
    select: (data) => data?.data?.result ?? [],
  });
};
