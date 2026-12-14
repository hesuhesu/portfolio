import { useQuery, UseQueryResult } from '@tanstack/react-query';
import { previewExperienceContractPrintApi } from '../../../../../api/experience';

export const usePreviewExperienceContract = (
  experienceId: number,
): UseQueryResult<string[]> => {
  return useQuery({
    queryFn: () => previewExperienceContractPrintApi(experienceId),
    queryKey: ['previewExperienceContractPrint', experienceId],
    select: (data: any) => data?.data ?? [],
    enabled: experienceId !== 0,
  });
};
