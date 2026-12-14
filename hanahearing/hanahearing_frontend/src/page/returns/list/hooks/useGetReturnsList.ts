import { useQuery } from '@tanstack/react-query';
import { getReturnsListApi } from '../../../../api/returns';
import { DefaultResType } from '../../../../common/types/response';
import { useEffectiveFranchiseId } from '../../../../common/hooks/useEffectiveFranchiseId';
import {
  ReturnsListMapType,
  ReturnsListSearchParamType,
} from '../../interface';

export default function useGetReturnsList(param: ReturnsListSearchParamType) {
  const effectiveFranchiseId = useEffectiveFranchiseId(param.franchiseId);

  const apiParam = {
    ...param,
    franchiseId:
      effectiveFranchiseId != null && Number(effectiveFranchiseId) === -1
        ? '-1'
        : effectiveFranchiseId != null
          ? String(effectiveFranchiseId)
          : param.franchiseId,
  };

  return useQuery<
    DefaultResType<ReturnsListMapType>,
    Error,
    ReturnsListMapType
  >({
    queryFn: () => getReturnsListApi(apiParam),
    queryKey: ['getReturnsList', apiParam],
    enabled: !!apiParam.franchiseId && apiParam.franchiseId !== 'null',
    select: (res) => res.data.result,
  });
}
