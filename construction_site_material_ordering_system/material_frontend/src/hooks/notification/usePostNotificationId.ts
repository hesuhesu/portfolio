import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postNotificationIdApi } from '../../api/notification';
import { useModal } from '../../common/hooks/useModal';

export const usePostNotificationId = (depth: number = 2) => {
  const qc = useQueryClient();
  const { handleModal, resetModal } = useModal();
  return useMutation({
    mutationFn: (id: number | null) => postNotificationIdApi(id),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        qc.invalidateQueries({
          queryKey: ['getNotificationList'],
        });
        // handleModal({
        //   isOpen: true,
        //   contents: '알림이 읽음 처리되었습니다.',
        //   type: 'alert',
        //   depth: depth,
        // });
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '알림 읽음 처리에 실패하였습니다.',
        type: 'alert',
        depth: depth,
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: '알림 읽음 처리에 실패하였습니다.',
        type: 'alert',
        depth: depth,
      });
    },
  });
};
