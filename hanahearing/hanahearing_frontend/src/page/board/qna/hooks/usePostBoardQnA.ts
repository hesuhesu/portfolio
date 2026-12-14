import { useMutation } from '@tanstack/react-query';
import { postBoardQnAApi } from '../../../../api/board/qna';
import { useModal } from '../../../../common/hooks/useModal';
import useGoToNavigation from '../../../../common/hooks/useGoNavigation';
import { jwtInfo } from '../../../../common/state';
import { useAtomValue } from 'jotai';

export const usePostBoardQnA = () => {
  const jwt = useAtomValue(jwtInfo);
  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();

  return useMutation({
    // mutationFn: (data: any) => postBoardQnAApi(data.franchiseId, data),
    mutationFn: (data: any) => {
      const requestData = {
        ...data,
        franchiseId: jwt?.role === '1' ? 9999 : data.franchiseId,
      };
      return postBoardQnAApi(requestData);
    },
    onSuccess: (res) => {
      if (res.data.code === '0000') {
        handleModal({
          isOpen: true,
          title: '등록 성공',
          contents: '1:1문의 게시물 등록이 완료되었습니다.',
          type: 'confirm',
          closeAction: () => {
            goToNavigation(`board/qna/detail/${res.data.result}`, {}, false);
          },
        });
        return;
      }
      handleModal({
        isOpen: true,
        title: '등록 실패',
        contents: '1:1문의 게시물 등록을 실패했습니다.',
        type: 'error',
      });
    },
    onError: () => {
      handleModal({
        isOpen: true,
        title: '등록 실패',
        contents: '1:1문의 게시물 등록을 실패했습니다.',
        type: 'error',
      });
    },
  });
};
