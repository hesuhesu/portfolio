import { useMutation, useQueryClient } from '@tanstack/react-query';
import { putIncomingIncomingId } from '../../../../api/incoming/management';
import { GetIncomingIncomingIdForm } from '../../interface/management';
import useGoToNavigation from '../../../../common/hooks/useGoNavigation';
import { useModal } from '../../../../common/hooks/useModal';

export const usePutIncomingIncomingId = () => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();
  return useMutation({
    mutationFn: (data: GetIncomingIncomingIdForm) =>
      putIncomingIncomingId(data),
    onSuccess: (res, variables) => {
      if (String(res?.data?.code) === '0000') {
        goToNavigation(`incoming/detail/${variables?.incomingId}`, {}, true);
        return;
      }
      handleModal({
        isOpen: true,
        title: '오류',
        contents: res?.data?.message ?? '정보 갱신에 실패하였습니다.',
        type: 'error',
      });
    },
    onError: () => {
      handleModal({
        isOpen: true,
        title: '오류',
        contents: '정보 갱신에 실패하였습니다.',
        type: 'error',
      });
    },
  });
};
