import { useQuery } from '@tanstack/react-query';
import { GetSpecialsCompanyInstructionsApiForm } from '../../interfaces/업체지시사항';
import { getSpecialsCompanyInstructionsApi } from '../../apis/업체지시사항';

/**
 * 업체 지시사항 목록 조회
 * GET /api/specials/company-instructions
 * Hook: useGetSpecialsCompanyInstructions
 */
export const useGetSpecialsCompanyInstructions = (
  data?: GetSpecialsCompanyInstructionsApiForm,
) => {
  return useQuery({
    queryKey: ['getSpecialsCompanyInstructions', data],
    queryFn: () => getSpecialsCompanyInstructionsApi(data),
    enabled: !!data,
    select: (data) => data?.data?.result ?? [],
    // meta: { showSpinner: false },
  });
};
