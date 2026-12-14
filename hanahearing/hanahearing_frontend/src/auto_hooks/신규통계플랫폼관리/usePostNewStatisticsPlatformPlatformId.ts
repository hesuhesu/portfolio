import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postNewStatisticsPlatformPlatformIdApi } from '../../auto_apis/신규통계플랫폼관리';
import { PostNewStatisticsPlatformPlatformIdApiForm } from '../../auto_interfaces/신규통계플랫폼관리';
import useGoNavigation from '../../common/hooks/useGoNavigation';
import { useModal } from '../../common/hooks/useModal';

/**
 * 플랫폼 수정
 * POST /api/newStatistics/platform/{platformId}
 * Hook: usePostNewStatisticsPlatformPlatformId
 */
export const usePostNewStatisticsPlatformPlatformId = (depth: number = 8) => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  const { goToNavigation } = useGoNavigation();

  return useMutation({
    mutationFn: (data?: PostNewStatisticsPlatformPlatformIdApiForm) =>
      postNewStatisticsPlatformPlatformIdApi(data),

    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000') {
        qc.invalidateQueries({
          queryKey: ['getNewStatisticsPlatform'],
        });
        handleModal({
          isOpen: true,
          contents: '플랫폼 수정 완료했습니다.',
          type: 'confirm',
          depth,
        });
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '플랫폼 수정에 실패했습니다.',
        type: 'error',
        depth,
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: err?.data?.message ?? '에러가 발생했습니다.',
        type: 'error',
        depth,
      });
    },
  });
};
