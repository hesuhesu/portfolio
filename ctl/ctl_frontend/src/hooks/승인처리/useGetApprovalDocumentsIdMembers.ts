import { useQuery } from '@tanstack/react-query';
import {
  GetApprovalDocumentsIdMembersApiForm,
  GetApprovalDocumentsIdMembersForm,
} from '../../interfaces/승인처리';
import { getApprovalDocumentsIdMembersApi } from '../../apis/승인처리';

/**
 * 결재 대상자 목록 조회
 * GET /api/approval/documents/{id}/members
 * Hook: useGetApprovalDocumentsIdMembers
 */
// @preserve-start
export const useGetApprovalDocumentsIdMembers = (
  data?: GetApprovalDocumentsIdMembersApiForm,
) => {
  return useQuery({
    queryKey: ['getApprovalDocumentsIdMembers', data],
    queryFn: () => getApprovalDocumentsIdMembersApi(data),
    enabled: !!data && !!data?.id,
    select: (res) =>
      (res?.data?.result ?? []) as GetApprovalDocumentsIdMembersForm[],
  });
};
// @preserve-end
