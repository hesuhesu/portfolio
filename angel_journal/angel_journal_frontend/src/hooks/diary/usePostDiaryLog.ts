import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postDiaryLogApi } from '../../api/diary';
import { useModal } from '../../common/hooks/useModal';
import { PostDiaryLogApiForm } from '../../interface/diary';

// mode 1: 일지 생성, 2: 일지 수정
export const usePostDiaryLog = () => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: ({
      data,
      modify = false,
    }: {
      data: PostDiaryLogApiForm;
      modify?: boolean;
    }) => postDiaryLogApi({ ...data }),
    onSuccess: (res, modify) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        qc.invalidateQueries({ queryKey: ['getDiaryLogHistory'] });
        return;
      }
      handleModal({
        isOpen: true,
        contents:
          res?.data?.message ??
          `일지 ${modify ? '수정' : '생성'}에 실패했습니다.`,
        type: 'alert',
      });
    },
    onError: (err, modify) => {
      handleModal({
        isOpen: true,
        contents: `일지 ${modify ? '수정' : '생성'}에 실패했습니다.`,
        type: 'alert',
      });
    },
  });
};
