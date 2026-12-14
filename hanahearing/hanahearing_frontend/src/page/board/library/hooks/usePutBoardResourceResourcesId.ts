import { useMutation } from '@tanstack/react-query';
import { useModal } from '../../../../common/hooks/useModal';
import { putBoardResourceResourcesIdApi } from '../../../../api/board/library';
import useGoToNavigation from '../../../../common/hooks/useGoNavigation';

export const usePutBoardResourceResourcesId = () => {
  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();
  return useMutation({
    mutationFn: (variables: { id: number; data: any }) =>
      putBoardResourceResourcesIdApi(variables.id, variables.data),

    onSuccess: (res) => {
      if (res?.data?.code === '0000') {
        handleModal({
          isOpen: true,
          title: '수정 성공',
          contents: '자료실에 게시물 수정이 완료되었습니다.',
          type: 'confirm',
          closeAction: () => {
            goToNavigation(
              `board/library/detail/${res.data.result}`,
              {},
              false,
            );
          },
        });
        return;
      }
      handleModal({
        isOpen: true,
        title: '수정 실패',
        contents: res?.data?.message ?? '자료실에 게시물 수정을 실패했습니다.',
        type: 'error',
      });
    },
    onError: () => {
      handleModal({
        isOpen: true,
        title: '수정 실패',
        contents: '자료실에 게시물 수정을 실패했습니다.',
        type: 'error',
      });
    },
  });
};
