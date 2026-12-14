import { useQuery } from '@tanstack/react-query';
import { DefaultResType } from '../../../../common/types/response';
import { SaleListMapType, SaleListSearchParamType } from '../../interface';
import { getSaleListApi } from '../../../../api/sale';
import { useEffectiveFranchiseId } from '../../../../common/hooks/useEffectiveFranchiseId';

export default function useGetSaleList(param: SaleListSearchParamType) {
  const effectiveFranchiseId = useEffectiveFranchiseId(param.franchiseId);

  const apiParam: SaleListSearchParamType = {
    ...param,
    franchiseId:
      effectiveFranchiseId != null
        ? String(effectiveFranchiseId)
        : param.franchiseId,
  };
  return useQuery<DefaultResType<SaleListMapType>, Error, SaleListMapType>({
    queryFn: () => getSaleListApi(apiParam),
    queryKey: ['getSaleList', apiParam],
    select: (res) => res.data.result,
    enabled: effectiveFranchiseId != null,
  });
}
