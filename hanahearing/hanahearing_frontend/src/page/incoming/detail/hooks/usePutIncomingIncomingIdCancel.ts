import { useMutation } from '@tanstack/react-query';
import { putIncomingIncomingIdCancelApi } from '../../../../api/incoming/management';
import { useModal } from '../../../../common/hooks/useModal';
import useGoToNavigation from '../../../../common/hooks/useGoNavigation';

export const usePutIncomingIncomingIdCancel = () => {
  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();
  return useMutation({
    mutationFn: (incomingId: number) =>
      putIncomingIncomingIdCancelApi(incomingId),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000') {
        goToNavigation('incoming/management', {}, false);
        return;
      }
      handleModal({
        isOpen: true,
        modalSize: 'md',
        title: '오류',
        contents: res?.data?.message ?? '입고 취소에 실패했습니다.',
        type: 'error',
      });
    },
    onError: () => {
      handleModal({
        isOpen: true,
        modalSize: 'md',
        title: '오류',
        contents: '입고 취소에 실패했습니다.',
        type: 'error',
      });
    },
  });
};
