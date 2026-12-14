import { useMutation, useQueryClient } from '@tanstack/react-query';
import { deleteAlertListAlertIdApi } from '../../api/common/alert';
import { useModal } from './useModal';

export const useDeleteAlertListAlertId = () => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: (alertId: number) => deleteAlertListAlertIdApi(alertId),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000') {
        qc.invalidateQueries({ queryKey: ['getAlertList'] });
        handleModal({
          isOpen: true,
          title: '삭제',
          contents: '알림이 삭제 되었습니다.',
          type: 'confirm',
        });
        return;
      }
      handleModal({
        isOpen: true,
        title: '에러',
        contents: res?.data?.message ?? '알림 삭제 실패',
        type: 'error',
      });
    },
    onError: () => {
      handleModal({
        isOpen: true,
        title: '에러',
        contents: '알림 삭제 실패',
        type: 'error',
      });
    },
  });
};
