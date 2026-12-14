import { useQuery } from '@tanstack/react-query';
import { getStatTurnoverApi } from '../../../../api/statistics';
import dayjs from 'dayjs';
import { GetStatTurnoverApiForm } from '../../interface/sales_revenue';

/** 전체 선택 시 franchiseId를 -1로 통일 (null/빈값 → -1) */
function normalizeFranchiseId(value: unknown): number {
  if (value === null || value === undefined || value === '') return -1;
  const n = Number(value);
  return Number.isNaN(n) ? -1 : n;
}

export const useGetStatTurnover = (data: GetStatTurnoverApiForm) => {
  return useQuery({
    queryKey: ['getStatTurnover', data],
    queryFn: () =>
      getStatTurnoverApi({
        ...data,
        franchiseId: normalizeFranchiseId(data?.franchiseId),
        startDate: dayjs(data?.startDate).format('YYYY-MM'),
        endDate: dayjs(data?.endDate).format('YYYY-MM'),
      }),
    enabled: !!(data?.startDate && data?.endDate),
    select: (data) => data?.data?.result ?? [],
  });
};
