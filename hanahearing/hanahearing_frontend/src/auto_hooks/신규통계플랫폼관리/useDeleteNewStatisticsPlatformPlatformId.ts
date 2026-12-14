import { useMutation, useQueryClient } from '@tanstack/react-query';
import { deleteNewStatisticsPlatformPlatformIdApi } from '../../auto_apis/신규통계플랫폼관리';
import { DeleteNewStatisticsPlatformPlatformIdApiForm } from '../../auto_interfaces/신규통계플랫폼관리';
import useGoNavigation from '../../common/hooks/useGoNavigation';
import { useModal } from '../../common/hooks/useModal';

/**
 * 플랫폼 삭제
 * DELETE /api/newStatistics/platform/{platformId}
 * Hook: useDeleteNewStatisticsPlatformPlatformId
 */
export const useDeleteNewStatisticsPlatformPlatformId = (depth: number = 8) => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  const { goToNavigation } = useGoNavigation();

  return useMutation({
    mutationFn: (data?: DeleteNewStatisticsPlatformPlatformIdApiForm) =>
      deleteNewStatisticsPlatformPlatformIdApi(data),

    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000') {
        qc.invalidateQueries({ queryKey: ['getNewStatisticsPlatform'] });
        handleModal({
          isOpen: true,
          contents: '플랫폼 삭제가 완료되었습니다.',
          type: 'confirm',
          depth,
        });
        return;
      }
      handleModal({
        isOpen: true,
        contents: '플랫폼 삭제에 실패했습니다.',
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
