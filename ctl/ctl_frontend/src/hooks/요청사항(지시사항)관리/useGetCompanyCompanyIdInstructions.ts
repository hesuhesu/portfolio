import { useQuery } from '@tanstack/react-query';
import { GetCompanyCompanyIdInstructionsApiForm } from '../../interfaces/요청사항(지시사항)관리';
import { getCompanyCompanyIdInstructionsApi } from '../../apis/요청사항(지시사항)관리';

/**
 * 지시사항 목록 조회
 * GET /api/company/{companyId}/instructions
 * Hook: useGetCompanyCompanyIdInstructions
 */
export const useGetCompanyCompanyIdInstructions = (
  data?: GetCompanyCompanyIdInstructionsApiForm,
) => {
  return useQuery({
    queryKey: ['getCompanyCompanyIdInstructions', data],
    queryFn: () => getCompanyCompanyIdInstructionsApi(data),
    enabled: !!data && !!data?.companyId,
    select: (data) => data?.data?.result ?? [],
    // meta: { showSpinner: false },
  });
};
