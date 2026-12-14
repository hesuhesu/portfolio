import { useQuery } from '@tanstack/react-query';
import { getVendorCommonDetailApi } from '../../apis/기타거래처관련';
import { GetVendorCommonDetailApiForm } from '../../interfaces/기타거래처관련';

export const useGetVendorCommonDetail = (
  data?: GetVendorCommonDetailApiForm,
) => {
  return useQuery({
    queryKey: ['getVendorCommonDetail', data],
    queryFn: () => getVendorCommonDetailApi(data),
    enabled: !!data?.code,
    select: (data) => data?.data?.result ?? [],
  });
};
