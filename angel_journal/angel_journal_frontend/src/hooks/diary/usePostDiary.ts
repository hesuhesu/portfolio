import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postDiaryApi } from '../../api/diary';
import { useModal } from '../../common/hooks/useModal';
import { PostDiaryApiForm } from '../../interface/diary';

export const usePostDiary = () => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: (data: PostDiaryApiForm) => postDiaryApi(data),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        qc.invalidateQueries({
          queryKey: ['getDiary'],
        });
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '일지 생성에 실패했습니다.',
        type: 'alert',
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: '일지 생성에 실패했습니다.',
        type: 'alert',
      });
    },
  });
};
