import { useMutation, useQueryClient } from '@tanstack/react-query';
import { deleteCustomerMemoApi } from '../../../../../api/customer';
import { useModal } from '../../../../../common/hooks/useModal';
import { useParams } from 'react-router-dom';

export default function useDeleteCustomerMemo() {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  const { id } = useParams();
  const customerId = Number(id ?? 0);

  return useMutation({
    mutationFn: (memoId: number) => deleteCustomerMemoApi({ memoId }),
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
          title: '메모 삭제',
          contents: res?.data?.message ?? '삭제되었습니다.',
          type: 'confirm',
        });
        return;
      }
      handleModal({
        isOpen: true,
        title: '메모 삭제',
        contents: res?.data?.message ?? '삭제에 실패했습니다.',
        type: 'error',
      });
    },
    onError: () => {
      handleModal({
        isOpen: true,
        title: '메모 삭제',
        contents: '삭제에 실패했습니다.',
        type: 'error',
      });
    },
  });
}
