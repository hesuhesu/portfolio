import { useMutation } from '@tanstack/react-query';
import { useModal } from '../../../../common/hooks/useModal';
import { putQnAIdApi } from '../../../../api/board/qna';
import useGoToNavigation from '../../../../common/hooks/useGoNavigation';

export const usePutQnAId = () => {
  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();
  return useMutation({
    mutationFn: (variables: { id: number; data: any }) =>
      putQnAIdApi(variables.id, variables.data),

    onSuccess: (res) => {
      if (res?.data?.code === '0000') {
        handleModal({
          isOpen: true,
          title: '수정 성공',
          contents: '1:1문의 게시물 수정이 완료되었습니다.',
          type: 'confirm',
          closeAction: () => {
            goToNavigation(`board/qna/detail/${res.data.result}`, {}, false);
          },
        });
        return;
      }
      handleModal({
        isOpen: true,
        title: '수정 실패',
        contents: res?.data?.message,
        type: 'error',
      });
    },
    onError: (error: any) => {
      const message = error?.response?.data?.message;
      handleModal({
        isOpen: true,
        title: '수정 실패',
        contents: message,
        type: 'error',
      });
    },
  });
};
