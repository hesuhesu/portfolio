import { useMutation, useQueryClient } from '@tanstack/react-query';
import useGoToNavigation from '../../../../common/hooks/useGoNavigation';
import { useModal } from '../../../../common/hooks/useModal';
import { PostHqProcessHistoryApiForm } from '../interface';
import { postHqProcessHistoryApi } from '../../../../api/hq_processing';

export const usePostHqProcessHistory = () => {
  const qc = useQueryClient();
  const { goToNavigation } = useGoToNavigation();
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: (data: PostHqProcessHistoryApiForm) =>
      postHqProcessHistoryApi(data),
    onSuccess: (res) => {
      if (res?.data?.code === '0000') {
        qc.invalidateQueries({ queryKey: ['getHqProcessHistory'] });
        handleModal({
          isOpen: true,
          title: '본부 처리 내역',
          contents: '본부 처리 내역 갱신에 성공하였습니다.',
          type: 'confirm',
        });
        return;
      }
      handleModal({
        isOpen: true,
        title: '본부 처리 실패',
        contents: res?.data?.message || '알 수 없는 오류가 발생했습니다.',
        type: 'error',
      });
    },
    onError: (error) => {
      handleModal({
        isOpen: true,
        title: '본부 처리 실패',
        contents: '본부 처리에 실패했습니다!',
        type: 'error',
      });
    },
  });
};
