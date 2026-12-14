import { useQuery } from '@tanstack/react-query';
import { GetMemberDepartmentsApiForm } from '../../interfaces/사용자관리';
import { getMemberDepartmentsApi } from '../../apis/사용자관리';

/**
 * 부서 조회
 * GET /api/member/departments
 * Hook: useGetMemberDepartments
 */
// @preserve-start
export const useGetMemberDepartments = (
  data?: GetMemberDepartmentsApiForm,
  enabled: boolean = true,
) => {
  return useQuery({
    queryKey: ['getMemberDepartments', data],
    queryFn: () => getMemberDepartmentsApi(data),
    enabled: enabled,
    select: (data) => data?.data?.result ?? [],
    // meta: { showSpinner: false },
  });
};
// @preserve-end
