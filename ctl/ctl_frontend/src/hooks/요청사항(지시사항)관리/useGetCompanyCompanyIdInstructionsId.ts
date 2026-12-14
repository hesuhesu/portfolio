import { useQuery } from '@tanstack/react-query';
import { GetCompanyCompanyIdInstructionsIdApiForm } from '../../interfaces/요청사항(지시사항)관리';
import { getCompanyCompanyIdInstructionsIdApi } from '../../apis/요청사항(지시사항)관리';

/**
 * 지시사항 상세 조회
 * GET /api/company/{companyId}/instructions/{id}
 * Hook: useGetCompanyCompanyIdInstructionsId
 */
export const useGetCompanyCompanyIdInstructionsId = (
  data?: GetCompanyCompanyIdInstructionsIdApiForm,
) => {
  return useQuery({
    queryKey: ['getCompanyCompanyIdInstructionsId', data],
    queryFn: () => getCompanyCompanyIdInstructionsIdApi(data),
    enabled: !!data && !!data?.companyId && !!data?.id,
    select: (data) => data?.data?.result ?? [],
    // meta: { showSpinner: false },
  });
};
