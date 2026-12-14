import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postCustomerCallAiRejectApi } from '../../../../../../api/customer/callAi';
import type { ModalStateType } from '../../../../../component/modal/interface';
import type { ApiErrorShape, PageType } from '../interface';

export type RejectAiCallInput = {
  requestId: number;
  pageType: PageType;
  pageItemsLength: number;
  modalDepth: number;
};

type Options = {
  handleModal: (p: ModalStateType) => void;
  resetModal: (depth: number) => void;
  navigateAfterReject: () => void;
};

/** AI 통화 pending 거절 — 전역 스피너·invalidate·모달 닫기는 훅에서 처리 */
export function useRejectAiCallMutation({
  handleModal,
  resetModal,
  navigateAfterReject,
}: Options) {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: async ({ requestId, pageType }: RejectAiCallInput) => {
      const res = await postCustomerCallAiRejectApi(requestId, {
        rejectReservation: pageType === 'reservation',
        rejectConsultation: pageType === 'consultation',
      });
      if (res?.data?.code !== '0000') {
        throw new Error(res?.data?.message ?? '거절 처리에 실패했습니다.');
      }
      return res;
    },
    onSuccess: async (_data, variables) => {
      const { requestId, pageItemsLength, modalDepth } = variables;
      const shouldCloseModal = pageItemsLength <= 1;
      if (!shouldCloseModal) {
        navigateAfterReject();
      }
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ['callAiPendingList'] }),
        queryClient.invalidateQueries({
          queryKey: ['callAiPendingDetail', requestId],
        }),
      ]);
      if (shouldCloseModal) {
        resetModal(modalDepth);
      }
    },
    onError: (error: unknown, variables) => {
      const typedError = error as ApiErrorShape;
      handleModal({
        isOpen: true,
        type: 'alert',
        depth: variables.modalDepth + 2,
        contents:
          typedError?.response?.data?.message ??
          typedError?.data?.message ??
          (error instanceof Error ? error.message : null) ??
          '거절 처리 중 오류가 발생했습니다.',
      });
    },
  });

  return {
    rejectAsync: mutation.mutateAsync,
    isRejectPending: mutation.isPending,
  };
}
