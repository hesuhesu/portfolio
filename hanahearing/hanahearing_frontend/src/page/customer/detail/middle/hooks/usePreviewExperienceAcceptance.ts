import { useQuery, UseQueryResult } from '@tanstack/react-query';
import { previewExperienceAcceptancePrintApi } from '../../../../../api/experience';

/** T 동의정보 PDF 페이지 이미지(base64) 미리보기 */
export const usePreviewExperienceAcceptance = (
  experienceId: number,
): UseQueryResult<string[]> => {
  return useQuery({
    queryFn: () => previewExperienceAcceptancePrintApi(experienceId),
    queryKey: ['previewExperienceAcceptancePrint', experienceId],
    select: (data: any) => data?.data ?? [],
    enabled: experienceId !== 0,
  });
};
