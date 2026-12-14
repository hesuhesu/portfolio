import { useMutation, useQueryClient } from '@tanstack/react-query';
import { patchCallHistoryIdMemoApi } from '../../../../../api/dashboard/call_history';
import useGoToNavigation from '../../../../../common/hooks/useGoNavigation';
import { useModal } from '../../../../../common/hooks/useModal';

// mode: S(스케줄), C(고객 정보)
export const usePatchCallHistoryIdMemo = (
  depth: number = 1,
  mode: string = 'S',
) => {
  const qc = useQueryClient();
  const { handleModal, resetModal } = useModal();
  const { goToNavigation } = useGoToNavigation();
  return useMutation({
    mutationFn: ({ id, memo }: { id: number; memo: string }) =>
      patchCallHistoryIdMemoApi({ id: id, memo: memo }),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000') {
        if (mode === 'S') {
          qc.invalidateQueries({
            queryKey: ['getCallHistoryCard'],
          });
        } else if (mode === 'C') {
          qc.invalidateQueries({
            queryKey: ['getCustomerMiddleCard'],
          });
        }

        handleModal({
          isOpen: true,
          title: '메모 수정',
          contents: '통화 기록 메모 수정에 성공했습니다.',
          type: 'confirm',
          depth: depth + 1,
        });
        resetModal(depth);
        return;
      }
      handleModal({
        isOpen: true,
        title: '메모 수정',
        contents: res?.data?.message ?? '메모 수정에 실패했습니다.',
        type: 'error',
        depth: depth + 1,
      });
    },
    onError: () => {
      handleModal({
        isOpen: true,
        title: '보청기 등록',
        contents: '보청기 등록에 실패했습니다.',
        type: 'error',
        depth: depth + 1,
      });
    },
  });
};
