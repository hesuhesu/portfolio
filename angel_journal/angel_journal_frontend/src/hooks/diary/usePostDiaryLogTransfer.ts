import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postDiaryLogTransferApi } from '../../api/diary';
import { useModal } from '../../common/hooks/useModal';
import { PostDiaryLogTransferApiForm } from '../../interface/diary';

export const usePostDiaryLogTransfer = () => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: (data: PostDiaryLogTransferApiForm) => {
      const payload = Object.fromEntries(
        Object.entries(data).filter(
          ([key, value]) =>
            !(
              (key === 'gyutaeCount' || key === 'hasSmileTime') &&
              value === null
            ),
        ),
      );

      return postDiaryLogTransferApi(payload as PostDiaryLogTransferApiForm);
    },
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        // qc.invalidateQueries({ queryKey: ['getDiaryLog'] });
        handleModal({
          isOpen: true,
          contents: `보건일지가 이관되었습니다.`,
          type: 'alert',
        });
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? `보건일지 이관에 실패했습니다.`,
        type: 'alert',
      });
    },
    onError: (err) => {
      handleModal({
        isOpen: true,
        contents: `보건일지 이관에 실패했습니다.`,
        type: 'alert',
      });
    },
  });
};
