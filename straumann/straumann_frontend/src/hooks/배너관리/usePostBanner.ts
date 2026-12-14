import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postBannerApi } from '../../apis/배너관리';
import useGoToNavigation from '../../common/hooks/useGoToNavigation';
import { useModal } from '../../common/hooks/useModal';
import { PostBannerApiForm } from '../../interfaces/배너관리';

export const usePostBanner = (depth: number = 5) => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();

  return useMutation({
    mutationFn: (data: PostBannerApiForm) => postBannerApi(data),

    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        qc.invalidateQueries({ queryKey: ['getBanner'] });
        handleModal({
          isOpen: true,
          contents: '배너가 등록되었습니다.',
          type: 'alert',
          depth,
        });
        return;
      }

      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '배너 등록에 실패했습니다.',
        type: 'alert',
        depth,
      });
    },

    onError: () => {
      handleModal({
        isOpen: true,
        contents: '배너 등록에 실패했습니다.',
        type: 'alert',
        depth,
      });
    },
  });
};
