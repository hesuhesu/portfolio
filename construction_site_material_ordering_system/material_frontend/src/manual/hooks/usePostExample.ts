import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postExampleApi } from '../api/example';
import { useModal } from '../common/hooks/useModal';

export const usePostExample = (depth: number = 2) => {
  const qc = useQueryClient();
  const { handleModal, resetModal } = useModal();
  return useMutation({
    mutationFn: (data: number | null) => postExampleApi(data),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        qc.invalidateQueries({
          queryKey: ['getExample'],
        });
        resetModal(depth - 1);
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '예제1',
        type: 'alert',
        depth: depth,
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: '예제1',
        type: 'alert',
        depth: depth,
      });
    },
  });
};
