import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postMainpageMemoUncheckApi } from '../../../api/dashboard/dashboard';
import { useModal } from '../../../common/hooks/useModal';

/** 대시보드 메모 미확인 처리 */
export default function usePostMainpageMemoUncheck() {
  const qc = useQueryClient();
  const { handleModal, resetModal } = useModal();

  return useMutation({
    mutationFn: (memoId: number) => postMainpageMemoUncheckApi(memoId),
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
