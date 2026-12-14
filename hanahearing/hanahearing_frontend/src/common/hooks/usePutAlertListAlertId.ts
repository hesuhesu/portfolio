import { useMutation, useQueryClient } from '@tanstack/react-query';
import { putAlertListAlertIdApi } from '../../api/common/alert';
import { useModal } from './useModal';

export const usePutAlertListAlertId = () => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: (alertId: number) => putAlertListAlertIdApi(alertId),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000') {
        qc.invalidateQueries({ queryKey: ['getAlertList'] });
        handleModal({
          isOpen: true,
          title: '수정',
          contents: '읽음 처리 되었습니다.',
          type: 'confirm',
        });
        return;
      }
      handleModal({
        isOpen: true,
        title: '에러',
        contents: res?.data?.message ?? '상태 수정 실패',
        type: 'error',
      });
    },
    onError: () => {
      handleModal({
        isOpen: true,
        title: '에러',
        contents: '상태 수정 실패',
        type: 'error',
      });
    },
  });
};
