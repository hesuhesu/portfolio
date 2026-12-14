import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useAtomValue } from 'jotai';
import { patchCustomerMemoApi } from '../../../../../api/customer';
import { useModal } from '../../../../../common/hooks/useModal';
import { franchiseIdAtom } from '../../../../../common/state';
import { useParams } from 'react-router-dom';

export type PatchCustomerMemoPayload = {
  memoId: number;
  /** YYYY-MM-DD */
  date: string;
  memo: string;
};

export default function usePatchCustomerMemo() {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  const { id } = useParams();
  const customerId = Number(id ?? 0);
  const franchiseId = useAtomValue(franchiseIdAtom) ?? 0;

  return useMutation({
    mutationFn: (payload: PatchCustomerMemoPayload) =>
      patchCustomerMemoApi({
        memoId: payload.memoId,
        franchiseId,
        date: payload.date,
        memo: payload.memo,
      }),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000') {
        qc.invalidateQueries({
          queryKey: ['getCustomerMiddleCard'],
        });
        qc.invalidateQueries({
          queryKey: ['getCustomerCustomerId', customerId],
        });
        qc.invalidateQueries({
          queryKey: ['getMainpageMemo'],
        });
        handleModal({
          isOpen: true,
          title: '메모 수정',
          contents: res?.data?.message ?? '수정되었습니다.',
          type: 'confirm',
        });
        return;
      }
      handleModal({
        isOpen: true,
        title: '메모 수정',
        contents: res?.data?.message ?? '수정에 실패했습니다.',
        type: 'error',
      });
    },
    onError: () => {
      handleModal({
        isOpen: true,
        title: '메모 수정',
        contents: '수정에 실패했습니다.',
        type: 'error',
      });
    },
  });
}
