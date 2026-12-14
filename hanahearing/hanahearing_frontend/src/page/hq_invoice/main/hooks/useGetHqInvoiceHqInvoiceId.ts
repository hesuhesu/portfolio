import { useQuery } from '@tanstack/react-query';
import { getHqInvoiceHqInvoiceIdApi } from '../../../../api/hq_invoice';

export const useGetHqInvoiceHqInvoiceId = (hqInvoiceId: number | null) => {
  return useQuery({
    queryKey: ['getHqInvoiceHqInvoiceId', hqInvoiceId],
    queryFn: () => getHqInvoiceHqInvoiceIdApi(hqInvoiceId),
    enabled: !!hqInvoiceId,
    select: (data) => data?.data?.result ?? [],
  });
};
