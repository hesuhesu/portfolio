import { useQuery, UseQueryResult } from '@tanstack/react-query';
import { getProductListApi } from '../../../../../api/product/management';
import {
  ProductManagementListMapType,
  ProductManagementListSearchParamType,
} from '../../interface/list';
import { useSearchParams } from 'react-router-dom';
import { useEffectiveFranchiseId } from '../../../../../common/hooks/useEffectiveFranchiseId';

export const useGetProductList = (
  param: ProductManagementListSearchParamType,
  isPaginationSub?: boolean,
): UseQueryResult<ProductManagementListMapType> => {
  const [urlSearchParams] = useSearchParams();
  const effectiveFranchiseId = useEffectiveFranchiseId(param.franchiseId);
  const pageNo = !isPaginationSub
    ? (urlSearchParams.get('page') ?? 1)
    : param.page;

  const apiParam: ProductManagementListSearchParamType = {
    ...param,
    franchiseId:
      effectiveFranchiseId != null
        ? String(effectiveFranchiseId)
        : param.franchiseId,
  };

  return useQuery({
    queryFn: () => getProductListApi({ ...apiParam, page: Number(pageNo) }),
    queryKey: ['getProductList', apiParam, pageNo],
    select: (data) => data?.data?.result ?? [],
  });
};
