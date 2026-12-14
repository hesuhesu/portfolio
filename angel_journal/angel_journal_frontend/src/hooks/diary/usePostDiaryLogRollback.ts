import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postDiaryLogRollbackApi } from '../../api/diary';
import { useModal } from '../../common/hooks/useModal';
import { PostDiaryLogRollbackApiForm } from '../../interface/diary';

export const usePostDiaryLogRollback = () => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: (data: PostDiaryLogRollbackApiForm) =>
      postDiaryLogRollbackApi({ ...data }),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        qc.invalidateQueries({ queryKey: ['getDiaryLogHistory'] });
        qc.invalidateQueries({ queryKey: ['getDiaryLog'] });
        handleModal({
          isOpen: true,
          contents: `실행 취소되었습니다.`,
          type: 'alert',
        });
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? `실행 취소에 실패했습니다.`,
        type: 'alert',
      });
    },
    onError: (err) => {
      handleModal({
        isOpen: true,
        contents: `실행 취소에 실패했습니다.`,
        type: 'alert',
      });
    },
  });
};
