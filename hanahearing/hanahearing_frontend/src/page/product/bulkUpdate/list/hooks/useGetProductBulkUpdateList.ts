import { useQuery, UseQueryResult } from '@tanstack/react-query';
import { getProductBulkUpdateListApi } from '../../../../../api/product/bulkUpdate';
import {
  defaultProductBulkUpdateListMap,
  ProductBulkUpdateListMapType,
  ProductBulkUpdateListSearchParamType,
} from '../../interface/list';

/** 일괄적용 목록 조회 (querystring 기반 searchParam) */
export function useGetProductBulkUpdateList(
  param: ProductBulkUpdateListSearchParamType,
): UseQueryResult<ProductBulkUpdateListMapType> {
  return useQuery({
    queryFn: () => getProductBulkUpdateListApi(param),
    queryKey: ['getProductBulkUpdateList', param],
    select: (data) => data?.data?.result ?? defaultProductBulkUpdateListMap,
  });
}
