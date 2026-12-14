import { useQuery, UseQueryResult } from '@tanstack/react-query';
import {
  BillInvoiceListMapType,
  BillListSearchParamType,
  defaultBillInvoiceListMap,
} from '../../interface/search';
import { getBillInvoiceListApi } from '../../../../api/bill/search';

export const useGetBillInvoiceList = (
  param: BillListSearchParamType,
): UseQueryResult<BillInvoiceListMapType> => {
  return useQuery({
    queryFn: () => getBillInvoiceListApi(param),
    queryKey: ['getBillInvoiceList', param],
    select: (data) => data?.data.result ?? defaultBillInvoiceListMap,
    enabled: param.franchiseId !== 0,
  });
};
