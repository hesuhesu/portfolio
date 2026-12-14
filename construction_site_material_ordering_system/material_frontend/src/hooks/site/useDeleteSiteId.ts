import { useMutation, useQueryClient } from '@tanstack/react-query';
import { deleteSiteIdApi } from '../../api/site';
import { useModal } from '../../common/hooks/useModal';

export const useDeleteSiteId = (depth: number = 2) => {
  const qc = useQueryClient();
  const { handleModal, resetModal } = useModal();
  return useMutation({
    mutationFn: ({ id, status }: { id: number; status: string }) =>
      deleteSiteIdApi({ id: id, status: status }),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        qc.invalidateQueries({
          queryKey: ['getSiteId'],
        });
        handleModal({
          isOpen: true,
          contents: '상태 변경이 완료되었습니다.',
          type: 'alert',
          depth: depth,
        });
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '상태 변경에 실패하였습니다.',
        type: 'alert',
        depth: depth,
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: '상태 변경에 실패하였습니다.',
        type: 'alert',
        depth: depth,
      });
    },
  });
};
