import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useAtomValue } from 'jotai';
import { useParams } from 'react-router-dom';
import { postCustomerCustomerIdMemoApi } from '../../../../../api/customer';
import { useModal } from '../../../../../common/hooks/useModal';
import { franchiseIdAtom } from '../../../../../common/state';

export type PostCustomerMemoPayload = {
  /** YYYY-MM-DD */
  date: string;
  memo: string;
};

export default function usePostCustomerMemo() {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  const { id } = useParams();
  const customerId = Number(id ?? 0);
  const franchiseId = useAtomValue(franchiseIdAtom) ?? 0;

  return useMutation({
    mutationFn: (payload: PostCustomerMemoPayload) =>
      postCustomerCustomerIdMemoApi(customerId, {
        franchiseId,
        date: payload.date,
        memo: payload.memo,
      }),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000') {
        qc.invalidateQueries({
          queryKey: ['getCustomerCustomerId', customerId],
        });
        qc.invalidateQueries({
          queryKey: ['getMainpageMemo'],
        });
        qc.invalidateQueries({
          queryKey: ['getCustomerMiddleCard'],
        });
        handleModal({
          isOpen: true,
          title: '메모 저장',
          contents: res?.data?.message ?? '저장되었습니다.',
          type: 'confirm',
        });
        return;
      }
      handleModal({
        isOpen: true,
        title: '메모 저장',
        contents: res?.data?.message ?? '저장에 실패했습니다.',
        type: 'error',
      });
    },
    onError: () => {
      handleModal({
        isOpen: true,
        title: '메모 저장',
        contents: '저장에 실패했습니다.',
        type: 'error',
      });
    },
  });
}
