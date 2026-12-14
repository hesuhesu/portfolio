import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postCustomerCustomerIdMemoApi } from '../../../api/customer';
import { useModal } from '../../../common/hooks/useModal';

export type PostDashboardCustomerMemoVariables = {
  customerId: number;
  franchiseId: number;
  /** YYYY-MM-DD */
  date: string;
  memo: string;
};

/** 대시보드 캘린더(메모 슬롯)에서 고객 메모 등록 — 고객 상세와 동일 API */
export default function usePostDashboardCustomerMemo({
  onAfterSuccess,
}: {
  onAfterSuccess?: () => void;
} = {}) {
  const qc = useQueryClient();
  const { handleModal, resetModal } = useModal();

  return useMutation({
    mutationFn: (payload: PostDashboardCustomerMemoVariables) =>
      postCustomerCustomerIdMemoApi(payload.customerId, {
        franchiseId: payload.franchiseId,
        date: payload.date,
        memo: payload.memo,
      }),
    onSuccess: (res, variables) => {
      if (String(res?.data?.code) === '0000') {
        qc.invalidateQueries({ queryKey: ['getMainpageMemo'] });
        qc.invalidateQueries({ queryKey: ['postMainpageCalendar'] });
        qc.invalidateQueries({
          queryKey: ['getCustomerCustomerId', variables.customerId],
        });
        qc.invalidateQueries({ queryKey: ['getCustomerMiddleCard'] });
        resetModal(1);
        handleModal({
          isOpen: true,
          title: '메모',
          contents: res?.data?.message ?? '저장되었습니다.',
          type: 'confirm',
          depth: 2,
        });
        onAfterSuccess?.();
        return;
      }
      handleModal({
        isOpen: true,
        title: '메모',
        contents: res?.data?.message ?? '저장에 실패했습니다.',
        type: 'error',
        depth: 2,
      });
    },
    onError: () => {
      handleModal({
        isOpen: true,
        title: '메모',
        contents: '저장에 실패했습니다.',
        type: 'error',
        depth: 2,
      });
    },
  });
}
