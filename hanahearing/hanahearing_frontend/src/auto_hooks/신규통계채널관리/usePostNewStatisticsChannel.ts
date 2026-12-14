import { useMutation, useQueryClient } from '@tanstack/react-query';
import { PostNewStatisticsChannelApiForm } from '../../auto_interfaces/신규통계채널관리';
import { postNewStatisticsChannelApi } from '../../auto_apis/신규통계채널관리';
import { useModal } from '../../common/hooks/useModal';
import useGoNavigation from '../../common/hooks/useGoNavigation';

/**
 * 채널 등록
 * POST /api/newStatistics/channel
 * Hook: usePostNewStatisticsChannel
 */
export const usePostNewStatisticsChannel = (depth: number = 5) => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  const { goToNavigation } = useGoNavigation();

  return useMutation({
    mutationFn: (data?: PostNewStatisticsChannelApiForm) =>
      postNewStatisticsChannelApi(data),

    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000') {
        qc.invalidateQueries({ queryKey: ['getNewStatisticsChannel'] });
        handleModal({
          isOpen: true,
          contents: '채널 등록 완료되었습니다.',
          type: 'confirm',
          depth,
        });
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '채널 등록에 실패했습니다.',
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
