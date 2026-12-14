import { useQuery } from '@tanstack/react-query';
import { getOrdersProductAidTypeProductCategoryIdManufacturerIdApi } from '../../../../api/order/orderManagementController';

export const useGetOrdersProductAidTypeProductCategoryIdManufacturerId = (
  productCategoryId: number,
  manufacturerId: number,
) => {
  return useQuery({
    queryKey: [
      'getOrdersProductAidTypeProductCategoryIdManufacturerId',
      productCategoryId,
      manufacturerId,
    ],
    queryFn: () =>
      getOrdersProductAidTypeProductCategoryIdManufacturerIdApi(
        productCategoryId,
        manufacturerId,
      ),
    enabled: productCategoryId !== 0 && manufacturerId !== 0,
    select: (data) => data?.data?.result ?? [],
  });
};
