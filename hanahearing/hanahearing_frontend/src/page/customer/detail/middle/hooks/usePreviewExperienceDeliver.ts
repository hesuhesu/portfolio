import { useQuery, UseQueryResult } from '@tanstack/react-query';
import { previewExperienceDeliverPrintApi } from '../../../../../api/experience';

export const usePreviewExperienceDeliver = (
  experienceId: number,
): UseQueryResult<string[]> => {
  return useQuery({
    queryFn: () => previewExperienceDeliverPrintApi(experienceId),
    queryKey: ['previewExperienceDeliverPrint', experienceId],
    select: (data: any) => data?.data ?? [],
    enabled: experienceId !== 0,
  });
};
