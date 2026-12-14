import { useQuery } from '@tanstack/react-query';
import { getExperiencePresaleListApi } from '../../../../api/experience';
import { PresaleItem } from '../../interface/register';

export const useGetExperiencePresaleList = (params: {
  franchiseId: number | null;
  customerName?: string;
  productName?: string;
  excludeExperienceDetailIds?: number[];
  page: number;
  size: number;
  enabled?: boolean;
}) => {
  return useQuery({
    queryKey: ['getExperiencePresaleList', params],
    queryFn: () =>
      getExperiencePresaleListApi({
        franchiseId: params.franchiseId as number,
        customerName: params.customerName,
        productName: params.productName,
        excludeExperienceDetailIds: params.excludeExperienceDetailIds,
        page: params.page,
        size: params.size,
      }),
    enabled: !!params.franchiseId && (params.enabled ?? true),
    select: (res) => {
      const responseData = res?.data as any;
      const list = (responseData?.data ?? []) as Array<Record<string, unknown>>;
      return {
        data: list.map(
          (item): PresaleItem => ({
            presaleType: 'EXPERIENCE',
            experienceId: item.experienceId as number,
            experienceDetailId: item.experienceDetailId as number,
            saleDate: String(item.receiptAt ?? item.experienceStartAt ?? ''),
            customerId: item.customerId as number,
            customerName: String(item.customerName ?? ''),
            customerPhone: String(item.customerPhone ?? ''),
            platformId: item.platformId as number | undefined,
            platformName: String(item.platformName ?? ''),
            productId: item.productId as number,
            productName: String(item.productName ?? ''),
            manufacturerName: String(item.manufacturerName ?? ''),
            side: String(item.side ?? ''),
            depositPrice: item.depositPrice as number | undefined,
            salePrice: item.salePrice as number | undefined,
            productCode: String(item.productCode ?? ''),
            hearingAidTypeKor: String(item.hearingAidTypeKor ?? ''),
            hearingAidType: String(item.hearingAidType ?? ''),
            productPrice: Number(item.productPrice ?? 0),
            productCategoryName: String(item.productCategoryName ?? ''),
            productCategoryId: item.productCategoryId as number,
            manufacturerId: item.manufacturerId as number,
            isOrderDocumentNeeded: Boolean(item.isOrderDocumentNeeded),
          }),
        ),
        total: responseData?.total ?? 0,
      };
    },
  });
};
