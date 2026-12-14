import { useMutation, useQueryClient } from '@tanstack/react-query';
import { PostApprovalDocumentsIdApproveApiForm } from '../../interfaces/승인처리';
import { postApprovalDocumentsIdApproveApi } from '../../apis/승인처리';
import { useModal } from '../../common/hooks/useModal';

/**
 * 승인 처리
 * POST /api/approval/documents/{id}/approve
 * Hook: usePostApprovalDocumentsIdApprove
 */
// @preserve-start
export const usePostApprovalDocumentsIdApprove = (depth: number = 8) => {
  const qc = useQueryClient();
  const { alertModal, errorModal } = useModal();

  return useMutation({
    mutationFn: async (data?: PostApprovalDocumentsIdApproveApiForm) => {
      const res = await postApprovalDocumentsIdApproveApi(data);
      if (res?.data?.code !== '0000') {
        throw new Error(res?.data?.message ?? '승인 처리에 실패했습니다.');
      }
      return res;
    },
    onSuccess: (res) => {
      qc.invalidateQueries({ queryKey: ['getApprovalDocuments'] });
      qc.invalidateQueries({ queryKey: ['getApprovalDocumentsId'] });
      alertModal(res?.data?.message ?? '승인 처리되었습니다.', depth);
    },
    onError: (err: unknown) => {
      const message =
        err instanceof Error
          ? err.message
          : ((err as { data?: { message?: string } })?.data?.message ??
            '에러가 발생했습니다.');
      errorModal(message, depth);
    },
  });
};
// @preserve-end
