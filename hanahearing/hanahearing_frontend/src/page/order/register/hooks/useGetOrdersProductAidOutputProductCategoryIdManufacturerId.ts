import { useQuery } from '@tanstack/react-query';
import { getOrdersProductAidOutputProductCategoryIdManufacturerIdApi } from '../../../../api/order/orderManagementController';

export const useGetOrdersProductAidOutputProductCategoryIdManufacturerId = (
  productCategoryId: number,
  manufacturerId: number,
) => {
  return useQuery({
    queryKey: [
      'getOrdersProductAidOutputProductCategoryIdManufacturerId',
      productCategoryId,
      manufacturerId,
    ],
    queryFn: () =>
      getOrdersProductAidOutputProductCategoryIdManufacturerIdApi(
        productCategoryId,
        manufacturerId,
      ),
    enabled: productCategoryId !== 0 && manufacturerId !== 0,
    select: (data) => data?.data?.result ?? [],
  });
};
