import { useQuery, UseQueryResult } from '@tanstack/react-query';
import { BillInvoiceDetailType } from '../../interface/search';
import { getBillInvoiceDetailApi } from '../../../../api/bill/search';

export const useGetBillInvoiceDetail = (
  param: number,
): UseQueryResult<BillInvoiceDetailType> => {
  return useQuery({
    queryFn: () => getBillInvoiceDetailApi(param),
    queryKey: ['getBillInvoiceDetail', param],
    select: (data) => data?.data.result ?? [],
    enabled: param !== 0,
  });
};
