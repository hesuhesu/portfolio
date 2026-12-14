import { useQuery } from '@tanstack/react-query';
import { getOrdersProductAidPlatformProductCategoryIdManufacturerIdApi } from '../../../../api/order/orderManagementController';

export const useGetOrdersProductAidPlatformProductCategoryIdManufacturerId = (
  productCategoryId: number,
  manufacturerId: number,
) => {
  return useQuery({
    queryKey: [
      'getOrdersProductAidPlatformProductCategoryIdManufacturerId',
      productCategoryId,
      manufacturerId,
    ],
    queryFn: () =>
      getOrdersProductAidPlatformProductCategoryIdManufacturerIdApi(
        productCategoryId,
        manufacturerId,
      ),
    enabled: productCategoryId !== 0 && manufacturerId !== 0,
    select: (data) => data?.data?.result ?? [],
  });
};
