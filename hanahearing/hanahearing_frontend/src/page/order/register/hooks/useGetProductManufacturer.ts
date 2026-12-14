import { useQuery } from '@tanstack/react-query';
import { getProductListManufacturerApi } from '../../../../api/product/management';

export const useGetProductManufacturer = () => {
  return useQuery({
    queryKey: ['getProductManufacturer'],
    queryFn: () => getProductListManufacturerApi(),
    select: (data) => data?.data?.result ?? [],
  });
};
