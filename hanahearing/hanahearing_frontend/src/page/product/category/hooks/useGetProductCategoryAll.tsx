import { useQuery, UseQueryResult } from '@tanstack/react-query';
import { getProductCategoryAllApi } from '../../../../api/product/category';
import {
  defaultProductCategoryMap,
  ProductCategoryMapType,
} from '../interface';

export default function useGetProductCategoryAll(): UseQueryResult<ProductCategoryMapType> {
  return useQuery({
    queryFn: () => getProductCategoryAllApi(),
    queryKey: ['getProductCategoryAll'],
    select: (res) => res.data.result ?? defaultProductCategoryMap,
  });
}
