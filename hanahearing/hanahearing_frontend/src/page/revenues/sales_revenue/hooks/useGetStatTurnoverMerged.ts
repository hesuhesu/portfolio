import { useQuery } from '@tanstack/react-query';
import { getStatTurnoverMergedApi } from '../../../../api/statistics';
import { GetStatTurnoverMergedApiForm } from '../../../statistics/interface/sales_revenue';

/** 전체 선택 시 franchiseId를 -1로 통일 (null/빈값 → -1) */
function normalizeFranchiseId(value: unknown): number {
  if (value === null || value === undefined || value === '') return -1;
  const n = Number(value);
  return Number.isNaN(n) ? -1 : n;
}

export const useGetStatTurnoverMerged = (
  data: GetStatTurnoverMergedApiForm,
) => {
  return useQuery({
    queryKey: ['getStatTurnoverMerged', data],
    queryFn: () =>
      getStatTurnoverMergedApi({
        ...data,
        franchiseId: normalizeFranchiseId(data?.franchiseId),
      }),
    enabled: !!(data?.startAt && data?.endAt),
    select: (data) => data?.data?.result ?? [],
  });
};
