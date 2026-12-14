import { useQuery } from '@tanstack/react-query';
import { GetVendorTransactionPdfApiForm } from '../../interfaces/거래관련';
import { getVendorTransactionPdfApi } from '../../apis/거래관련';

export const useGetVendorTransactionPdf = (
  data?: GetVendorTransactionPdfApiForm,
) => {
  return useQuery({
    queryKey: ['getVendorTransactionPdf', data],
    queryFn: () => getVendorTransactionPdfApi(data),
    enabled: !!data?.code,
    select: (data) => data?.data?.result ?? [],
  });
};
