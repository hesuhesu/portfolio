import { useMutation, useQueryClient } from '@tanstack/react-query';
import { patchBannerApi } from '../../apis/배너관리';
import useGoToNavigation from '../../common/hooks/useGoToNavigation';
import { useModal } from '../../common/hooks/useModal';
import { PatchBannerApiForm } from '../../interfaces/배너관리';

export const usePatchBanner = (depth: number = 5) => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();

  return useMutation({
    mutationFn: (data: PatchBannerApiForm) => patchBannerApi(data),

    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        qc.invalidateQueries({ queryKey: ['getBanner'] });
        handleModal({
          isOpen: true,
          contents: '배너가 수정되었습니다.',
          type: 'alert',
          depth,
        });
        return;
      }

      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '배너 수정에 실패했습니다.',
        type: 'alert',
        depth,
      });
    },

    onError: () => {
      handleModal({
        isOpen: true,
        contents: '배너 수정에 실패했습니다.',
        type: 'alert',
        depth,
      });
    },
  });
};
