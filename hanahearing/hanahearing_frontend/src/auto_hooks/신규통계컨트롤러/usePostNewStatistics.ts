import { useMutation, useQueryClient } from '@tanstack/react-query';
import { PostNewStatisticsApiForm } from '../../auto_interfaces/신규통계컨트롤러';
import { postNewStatisticsApi } from '../../auto_apis/신규통계컨트롤러';
import { useModal } from '../../common/hooks/useModal';
import useGoNavigation from '../../common/hooks/useGoNavigation';

/**
 * 신규 통계 정보 입력
 * POST /api/newStatistics
 * Hook: usePostNewStatistics
 */
export const usePostNewStatistics = (depth: number = 5) => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  const { goToNavigation } = useGoNavigation();

  return useMutation({
    mutationFn: (data?: PostNewStatisticsApiForm) => postNewStatisticsApi(data),

    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000') {
        qc.invalidateQueries({ queryKey: ['getNewStatistics'] });
        handleModal({
          isOpen: true,
          contents: '통계 정보가 성공적으로 입력되었습니다.',
          type: 'confirm',
          depth,
        });
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '통계 정보 입력에 실패했습니다.',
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
