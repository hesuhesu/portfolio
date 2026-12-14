import { useQuery } from '@tanstack/react-query';
import { getPresaleListApi } from '../../../../api/sale';
import { PresaleItem } from '../../interface/register';

export const useGetPresaleList = (params: {
  franchiseId: number | null;
  customerName?: string;
  productName?: string;
  excludeSaleDetailIds?: number[];
  page: number;
  size: number;
  enabled?: boolean;
}) => {
  return useQuery({
    queryKey: ['getPresaleList', params],
    queryFn: () =>
      getPresaleListApi({
        franchiseId: params.franchiseId as number,
        customerName: params.customerName,
        productName: params.productName,
        excludeSaleDetailIds: params.excludeSaleDetailIds,
        page: params.page,
        size: params.size,
      }),
    enabled: !!params.franchiseId && (params.enabled ?? true),
    select: (res) => {
      const responseData = res?.data as any;
      const list = (responseData?.data ?? []) as PresaleItem[];
      return {
        data: list.map((item) => ({ ...item, presaleType: 'SALE' as const })),
        total: responseData?.total ?? 0,
      };
    },
  });
};
