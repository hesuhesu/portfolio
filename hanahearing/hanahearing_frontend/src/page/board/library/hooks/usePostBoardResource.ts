import { useMutation } from '@tanstack/react-query';
import { postBoardResourceApi } from '../../../../api/board/library';
import { useModal } from '../../../../common/hooks/useModal';
import useGoToNavigation from '../../../../common/hooks/useGoNavigation';

export const usePostBoardResource = () => {
  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();
  return useMutation({
    mutationFn: (data: any) => postBoardResourceApi(data),
    onSuccess: (res) => {
      if (res?.data?.code === '0000') {
        handleModal({
          isOpen: true,
          title: '등록 성공',
          contents: '자료실에 게시물 등록이 완료되었습니다.',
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
        title: '등록 실패',
        contents: res?.data?.message ?? '자료실에 게시물 등록을 실패했습니다.',
        type: 'error',
      });
    },
    onError: () => {
      handleModal({
        isOpen: true,
        title: '등록 실패',
        contents: '자료실에 게시물 등록을 실패했습니다.',
        type: 'error',
      });
    },
  });
};
