import { useMutation, useQueryClient } from '@tanstack/react-query';
import { PostApprovalDocumentsIdEmergencyApiForm } from '../../interfaces/승인처리';
import { postApprovalDocumentsIdEmergencyApi } from '../../apis/승인처리';
import { useModal } from '../../common/hooks/useModal';

/**
 * 긴급건 요청
 * POST /api/approval/documents/{id}/emergency
 * Hook: usePostApprovalDocumentsIdEmergency
 */
// @preserve-start
export const usePostApprovalDocumentsIdEmergency = (depth: number = 8) => {
  const qc = useQueryClient();
  const { alertModal, errorModal } = useModal();

  return useMutation({
    mutationFn: async (data?: PostApprovalDocumentsIdEmergencyApiForm) => {
      const res = await postApprovalDocumentsIdEmergencyApi(data);
      if (res?.data?.code !== '0000') {
        throw new Error(res?.data?.message ?? '긴급건 요청에 실패했습니다.');
      }
      return res;
    },
    onSuccess: (res) => {
      qc.invalidateQueries({ queryKey: ['getApprovalDocuments'] });
      qc.invalidateQueries({ queryKey: ['getApprovalDocumentsId'] });
      qc.invalidateQueries({ queryKey: ['getDashboardWorks'] });
      qc.invalidateQueries({ queryKey: ['getProgress'] });
      alertModal(res?.data?.message ?? '긴급건 요청되었습니다.', depth);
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
