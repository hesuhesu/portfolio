import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postFileApi } from '../../api/file';
import { useModal } from '../../common/hooks/useModal';
import { PostFileApiForm } from '../../interface/file';

export const usePostFile = () => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: (data: PostFileApiForm) => postFileApi(data),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        qc.invalidateQueries({
          queryKey: ['getFile'],
        });
        qc.invalidateQueries({ queryKey: ['getDiaryLogHistory'] });
        handleModal({
          isOpen: true,
          contents: res?.data?.message ?? '파일 등록에 성공했습니다.',
          type: 'alert',
          depth: 4,
        });
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '파일 수정에 실패했습니다.',
        type: 'alert',
        depth: 4,
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: '파일 수정에 실패했습니다.',
        type: 'alert',
      });
    },
  });
};
