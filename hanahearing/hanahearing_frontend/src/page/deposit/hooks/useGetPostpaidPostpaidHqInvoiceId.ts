import { useQuery } from '@tanstack/react-query';
import { getPostpaidPostpaidHqInvoiceIdApi } from '../../../api/deposit/post_deposit_management';

export const useGetPostpaidPostpaidHqInvoiceId = (
  hqInvoiceId: number | null,
) => {
  return useQuery({
    queryKey: ['getPostpaidPostpaidHqInvoiceId', hqInvoiceId],
    queryFn: () => getPostpaidPostpaidHqInvoiceIdApi(hqInvoiceId),
    enabled: !!hqInvoiceId,
    select: (data) => data?.data?.result ?? [],
  });
};
