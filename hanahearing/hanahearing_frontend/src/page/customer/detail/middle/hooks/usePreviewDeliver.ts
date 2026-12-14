import { useQuery, UseQueryResult } from '@tanstack/react-query';
import { previewSaleDeliverPrintApi } from '../../../../../api/sale';
import { getRepairPreviewReceiptApi } from '../../../../../api/repair';

export const usePreviewDeliver = (param: number): UseQueryResult<string[]> => {
  return useQuery({
    queryFn: () => previewSaleDeliverPrintApi(param),
    queryKey: ['previewSaleDeliverPrint', param],
    select: (data: any) => data?.data ?? [],
    enabled: param !== 0,
  });
};

export const useRepairpreviewReceipt = (
  param: number,
): UseQueryResult<string[]> => {
  return useQuery({
    queryFn: () => getRepairPreviewReceiptApi(param),
    queryKey: ['previewRepairDeliverPrint', param],
    select: (data: any) => data?.data ?? [],
    enabled: param !== 0,
  });
};
