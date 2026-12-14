import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useParams } from 'react-router-dom';
import {
  deleteCustomerServiceJourneyAttachmentApi,
  postCustomerServiceJourneyStepAttachmentApi,
  type ServiceJourneyAttachmentUploadParams,
} from '../../../../../../api/customer/serviceJourney';
import { useModal } from '../../../../../../common/hooks/useModal';

// 서비스 여정 스텝 첨부 업로드/삭제 후 reconcile이 포함된 GET까지 무효화
export default function useServiceJourneyStepAttachmentsMutation() {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  const { id: customerId } = useParams();
  const idNumber = Number(customerId ?? 0);

  const invalidate = () => {
    qc.invalidateQueries({ queryKey: ['serviceJourney'] });
  };

  const postMutation = useMutation({
    mutationFn: async (params: ServiceJourneyAttachmentUploadParams) => {
      const res = await postCustomerServiceJourneyStepAttachmentApi(
        idNumber,
        params,
      );
      const data = res?.data as { code?: string; message?: string } | undefined;
      if (!data || data.code !== '0000') {
        throw new Error(data?.message ?? '첨부 업로드에 실패했습니다.');
      }
      return res;
    },
    onSuccess: invalidate,
    onError: (error) => {
      const errorMessage =
        error instanceof Error ? error.message : '첨부 업로드에 실패했습니다.';
      handleModal({
        isOpen: true,
        type: 'alert',
        contents: errorMessage,
      });
      invalidate();
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (attachmentId: number) => {
      const res = await deleteCustomerServiceJourneyAttachmentApi(
        idNumber,
        attachmentId,
      );
      const data = res?.data as { code?: string; message?: string } | undefined;
      if (!data || data.code !== '0000') {
        throw new Error(data?.message ?? '첨부 삭제에 실패했습니다.');
      }
      return res;
    },
    onSuccess: invalidate,
    onError: (error) => {
      const errorMessage =
        error instanceof Error ? error.message : '첨부 삭제에 실패했습니다.';
      handleModal({
        isOpen: true,
        type: 'alert',
        contents: errorMessage,
      });
      invalidate();
    },
  });

  return {
    postAttachment: postMutation.mutate,
    deleteAttachment: deleteMutation.mutate,
    isAttachmentPending: postMutation.isPending || deleteMutation.isPending,
  };
}
