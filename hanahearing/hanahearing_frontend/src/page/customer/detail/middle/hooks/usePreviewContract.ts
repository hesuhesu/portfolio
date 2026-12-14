import { useQuery, UseQueryResult } from '@tanstack/react-query';
import { previewSaleContractPrintApi } from '../../../../../api/sale';
import {
  getRepairPreviewDeliverApi,
  getRepairPreviewReceiptApi,
} from '../../../../../api/repair';

export const usePreviewContract = (param: number): UseQueryResult<string[]> => {
  return useQuery({
    queryFn: () => previewSaleContractPrintApi(param),
    queryKey: ['previewSaleContractPrint', param],
    select: (data: any) => data?.data ?? [],
    enabled: param !== 0,
  });
};

export const usePreviewRepairReceipt = (
  param: number,
): UseQueryResult<string[]> => {
  return useQuery({
    queryFn: () => getRepairPreviewReceiptApi(param),
    queryKey: ['receiptSignature', param],
    select: (data: any) => data?.data ?? [],
    enabled: param !== 0,
  });
};

export const usePreviewRepairDeliver = (
  param: number,
): UseQueryResult<string[]> => {
  return useQuery({
    queryFn: () => getRepairPreviewDeliverApi(param),
    queryKey: ['previewRepairDeliverPrint', param],
    select: (data: any) => data?.data ?? [],
    enabled: param !== 0,
  });
};
