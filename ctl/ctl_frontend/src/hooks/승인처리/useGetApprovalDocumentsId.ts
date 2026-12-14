import { useQuery } from '@tanstack/react-query';
import {
  GetApprovalDocumentsIdApiForm,
  GetApprovalDocumentsIdForm,
} from '../../interfaces/승인처리';
import { getApprovalDocumentsIdApi } from '../../apis/승인처리';

/**
 * 승인 문서 상세 조회
 * GET /api/approval/documents/{id}
 * Hook: useGetApprovalDocumentsId
 */
// @preserve-start
export const useGetApprovalDocumentsId = (
  data?: GetApprovalDocumentsIdApiForm,
) => {
  return useQuery({
    queryKey: ['getApprovalDocumentsId', data],
    queryFn: () => getApprovalDocumentsIdApi(data),
    enabled: !!data && !!data?.id,
    select: (res) =>
      (res?.data?.result ?? undefined) as
        | GetApprovalDocumentsIdForm
        | undefined,
  });
};
// @preserve-end
