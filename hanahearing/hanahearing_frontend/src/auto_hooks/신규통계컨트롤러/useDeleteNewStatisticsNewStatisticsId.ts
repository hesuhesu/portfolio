import { useMutation, useQueryClient } from '@tanstack/react-query';
import { DeleteNewStatisticsNewStatisticsIdApiForm } from '../../auto_interfaces/신규통계컨트롤러';
import { deleteNewStatisticsNewStatisticsIdApi } from '../../auto_apis/신규통계컨트롤러';
import { useModal } from '../../common/hooks/useModal';
import useGoNavigation from '../../common/hooks/useGoNavigation';

/**
 * 신규 통계 삭제
 * DELETE /api/newStatistics/{newStatisticsId}
 * Hook: useDeleteNewStatisticsNewStatisticsId
 */
export const useDeleteNewStatisticsNewStatisticsId = (depth: number = 5) => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  const { goToNavigation } = useGoNavigation();

  return useMutation({
    mutationFn: (data?: DeleteNewStatisticsNewStatisticsIdApiForm) =>
      deleteNewStatisticsNewStatisticsIdApi(data),

    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000') {
        qc.invalidateQueries({ queryKey: ['getNewStatistics'] });
        handleModal({
          isOpen: true,
          contents: '통계 정보가 성공적으로 삭제되었습니다.',
          type: 'confirm',
          depth,
        });
        return;
      }
      handleModal({
        isOpen: true,
        contents: '통계 정보 삭제에 실패하였습니다.',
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
