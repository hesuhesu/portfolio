import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postDiaryLogMoveApi } from '../../api/diary';
import { useModal } from '../../common/hooks/useModal';
import { PostDiaryLogMoveApiForm } from '../../interface/diary';
import useGoToNavigation from '../../common/hooks/useGoToNavigation';

export const usePostDiaryLogMove = (depth: number = 4) => {
  const qc = useQueryClient();
  const { handleModal, resetModal } = useModal();
  const { goToNavigation } = useGoToNavigation();
  return useMutation({
    mutationFn: (data: PostDiaryLogMoveApiForm) => postDiaryLogMoveApi(data),
    onSuccess: (res, data) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        handleModal({
          isOpen: true,
          title: '확인',
          contents: `${data?.startDate} 일지의 기록이 ${data?.endDate} 일지로 ${data?.type === 'C' ? '복사' : '이동'}되었습니다.`,
          type: 'alert',
          depth: depth,
        });
        goToNavigation(`home?date=${data?.endDate}`, {}, false);
        resetModal(2);
        resetModal(1);
        return;
      }
      handleModal({
        isOpen: true,
        contents:
          res?.data?.message ??
          `일지 기록 ${data?.type === 'C' ? '복사' : '이동'}에 실패했습니다.`,
        type: 'alert',
        depth: depth,
      });
    },
    onError: (err: any, data: PostDiaryLogMoveApiForm) => {
      handleModal({
        isOpen: true,
        contents: `일지 기록 ${data?.type === 'C' ? '복사' : '이동'}에 실패했습니다.`,
        type: 'alert',
        depth: depth,
      });
    },
  });
};
