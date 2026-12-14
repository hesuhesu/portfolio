import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postNewStatisticsNewStatisticsIdApi } from '../../auto_apis/신규통계컨트롤러';
import { PostNewStatisticsNewStatisticsIdApiForm } from '../../auto_interfaces/신규통계컨트롤러';
import useGoNavigation from '../../common/hooks/useGoNavigation';
import { useModal } from '../../common/hooks/useModal';

/**
 * 신규 통계 정보 수정
 * POST /api/newStatistics/{newStatisticsId}
 * Hook: usePostNewStatisticsNewStatisticsId
 */
export const usePostNewStatisticsNewStatisticsId = (depth: number = 5) => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  const { goToNavigation } = useGoNavigation();

  return useMutation({
    mutationFn: (data?: PostNewStatisticsNewStatisticsIdApiForm) =>
      postNewStatisticsNewStatisticsIdApi(data),

    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000') {
        qc.invalidateQueries({ queryKey: ['getNewStatistics'] });
        qc.invalidateQueries({
          queryKey: ['getNewStatisticsNewStatisticsIdSummary'],
        });
        handleModal({
          isOpen: true,
          contents: `통계 정보가 수정되었습니다.`,
          type: 'confirm',
          depth,
        });
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '통계 정보 수정에 실패했습니다.',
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
