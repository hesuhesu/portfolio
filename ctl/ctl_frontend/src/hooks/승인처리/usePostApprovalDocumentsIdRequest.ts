import { useMutation, useQueryClient } from '@tanstack/react-query';
import { PostApprovalDocumentsIdRequestApiForm } from '../../interfaces/승인처리';
import { postApprovalDocumentsIdRequestApi } from '../../apis/승인처리';
import { useModal } from '../../common/hooks/useModal';

/**
 * 승인 요청
 * POST /api/approval/documents/{id}/request
 * Hook: usePostApprovalDocumentsIdRequest
 */
// @preserve-start
export const usePostApprovalDocumentsIdRequest = (depth: number = 8) => {
  const qc = useQueryClient();
  const { alertModal, errorModal } = useModal();

  return useMutation({
    mutationFn: async (data?: PostApprovalDocumentsIdRequestApiForm) => {
      const res = await postApprovalDocumentsIdRequestApi(data);
      if (res?.data?.code !== '0000') {
        throw new Error(res?.data?.message ?? '승인 요청에 실패했습니다.');
      }
      return res;
    },
    onSuccess: (res) => {
      qc.invalidateQueries({ queryKey: ['getApprovalDocuments'] });
      qc.invalidateQueries({ queryKey: ['getApprovalDocumentsId'] });
      qc.invalidateQueries({ queryKey: ['getApprovalDocumentsIdMembers'] });
      alertModal(res?.data?.message ?? '승인 요청되었습니다.', depth);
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
