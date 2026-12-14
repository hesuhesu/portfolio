import { useQuery } from '@tanstack/react-query';
import { get1004bangBoardPlanFormSummaryApi } from '../../api/1004-bang';

export const useGet1004bangBoardPlanFormSummary = (key: string) => {
  return useQuery({
    queryKey: ['get1004bangBoardPlanFormSummary'],
    queryFn: () => get1004bangBoardPlanFormSummaryApi(),
    enabled: key === '계획서식',
    select: (data) => data?.data?.result ?? [],
  });
};
