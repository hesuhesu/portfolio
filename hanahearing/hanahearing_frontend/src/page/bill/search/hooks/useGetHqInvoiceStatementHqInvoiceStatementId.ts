import { useQuery } from '@tanstack/react-query';
import { getHqInvoiceStatementHqInvoiceStatementIdApi } from '../../../../api/bill/search';

export const useGetHqInvoiceStatementHqInvoiceStatementId = (
  hqInvoiceStatementId: number | null,
) => {
  return useQuery({
    queryFn: () =>
      getHqInvoiceStatementHqInvoiceStatementIdApi(hqInvoiceStatementId),
    queryKey: ['getHqInvoiceStatement', hqInvoiceStatementId],
    enabled: !!hqInvoiceStatementId,
    select: (data) => data?.data.result ?? [],
  });
};
