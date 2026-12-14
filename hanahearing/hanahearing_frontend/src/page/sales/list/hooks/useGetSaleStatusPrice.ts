import { useQuery } from '@tanstack/react-query';
import { DefaultResType } from '../../../../common/types/response';
import { SaleListSearchParamType, SaleStatusPriceType } from '../../interface';
import { getSaleStatusPriceApi } from '../../../../api/sale';
import { useEffectiveFranchiseId } from '../../../../common/hooks/useEffectiveFranchiseId';

export default function useGetSaleStatusPrice(param: SaleListSearchParamType) {
  const effectiveFranchiseId = useEffectiveFranchiseId(param.franchiseId);

  const apiParam: SaleListSearchParamType = {
    ...param,
    franchiseId:
      effectiveFranchiseId != null
        ? String(effectiveFranchiseId)
        : param.franchiseId,
  };

  return useQuery<
    DefaultResType<SaleStatusPriceType[]>,
    Error,
    SaleStatusPriceType[]
  >({
    queryFn: () => getSaleStatusPriceApi(apiParam),
    queryKey: ['getSaleStatusPrice', apiParam],
    select: (res) => res.data.result ?? [],
    enabled: effectiveFranchiseId != null,
  });
}
