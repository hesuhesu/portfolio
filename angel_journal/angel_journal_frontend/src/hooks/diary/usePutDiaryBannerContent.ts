import { useMutation, useQueryClient } from '@tanstack/react-query';
import { putDiaryBannerContentApi } from '../../api/diary';
import { useModal } from '../../common/hooks/useModal';
import { PutDiaryBannerContentApiForm } from '../../interface/diary';

export const usePutDiaryBannerContent = () => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: (data: PutDiaryBannerContentApiForm) =>
      putDiaryBannerContentApi(data),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        qc.invalidateQueries({
          queryKey: ['getDiary'],
        });
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '메모 내용 저장에 실패했습니다.',
        type: 'alert',
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: '메모 내용 저장에 실패했습니다.',
        type: 'alert',
      });
    },
  });
};
