import { useQuery } from '@tanstack/react-query';
import {
  GetApprovalDocumentsApiForm,
  GetApprovalDocumentsForm,
} from '../../interfaces/승인처리';
import { getApprovalDocumentsApi } from '../../apis/승인처리';

const emptyApprovalDocumentsList: GetApprovalDocumentsForm = {
  contents: [],
  totalCount: 0,
  page: 1,
  size: 10,
  totalPage: 0,
  last: true,
};

/**
 * 승인 문서 목록 조회
 * GET /api/approval/documents
 * Hook: useGetApprovalDocuments
 */
// @preserve-start
export const useGetApprovalDocuments = (data?: GetApprovalDocumentsApiForm) => {
  return useQuery({
    queryKey: ['getApprovalDocuments', data],
    queryFn: () => getApprovalDocumentsApi(data),
    enabled: !!data,
    select: (res) => res?.data?.result ?? emptyApprovalDocumentsList,
  });
};
// @preserve-end
