import { useMutation, useQueryClient } from '@tanstack/react-query';
import { deleteBannerApi } from '../../apis/배너관리';
import useGoToNavigation from '../../common/hooks/useGoToNavigation';
import { useModal } from '../../common/hooks/useModal';
import { DeleteBannerApiForm } from '../../interfaces/배너관리';

export const useDeleteBanner = (depth: number = 5) => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();

  return useMutation({
    mutationFn: (data: DeleteBannerApiForm) => deleteBannerApi(data),

    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        qc.invalidateQueries({ queryKey: ['getBanner'] });
        handleModal({
          isOpen: true,
          contents: '배너가 삭제되었습니다.',
          type: 'alert',
          depth,
        });
        return;
      }

      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '배너 삭제에 실패했습니다.',
        type: 'alert',
        depth,
      });
    },

    onError: () => {
      handleModal({
        isOpen: true,
        contents: '배너 삭제에 실패했습니다.',
        type: 'alert',
        depth,
      });
    },
  });
};
