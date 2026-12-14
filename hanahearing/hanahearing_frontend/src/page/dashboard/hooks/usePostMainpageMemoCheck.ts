import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postMainpageMemoCheckApi } from '../../../api/dashboard/dashboard';
import { useModal } from '../../../common/hooks/useModal';

export default function usePostMainpageMemoCheck() {
  const qc = useQueryClient();
  const { handleModal, resetModal } = useModal();

  return useMutation({
    mutationFn: (memoId: number) => postMainpageMemoCheckApi(memoId),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000') {
        qc.invalidateQueries({ queryKey: ['getMainpageMemo'] });
        resetModal(1);
        return;
      }
      handleModal({
        depth: 2,
        isOpen: true,
        type: 'error',
        contents: res?.data?.message ?? '처리에 실패했습니다.',
      });
    },
    onError: () => {
      handleModal({
        depth: 2,
        isOpen: true,
        type: 'error',
        contents: '처리에 실패했습니다.',
      });
    },
  });
}
