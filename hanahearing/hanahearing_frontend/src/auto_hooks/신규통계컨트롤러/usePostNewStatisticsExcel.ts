import { useMutation, useQueryClient } from '@tanstack/react-query';
import { PostNewStatisticsExcelApiForm } from '../../auto_interfaces/신규통계컨트롤러';
import { postNewStatisticsExcelApi } from '../../auto_apis/신규통계컨트롤러';
import { useModal } from '../../common/hooks/useModal';
import useGoNavigation from '../../common/hooks/useGoNavigation';

/**
 * 신규 통계 엑셀 업로드
 * POST /api/newStatistics/excel
 * Hook: usePostNewStatisticsExcel
 */
export const usePostNewStatisticsExcel = (depth: number = 5) => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  const { goToNavigation } = useGoNavigation();

  return useMutation({
    mutationFn: (data?: PostNewStatisticsExcelApiForm) =>
      postNewStatisticsExcelApi(data),

    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000') {
        qc.invalidateQueries({ queryKey: ['getNewStatistics'] });
        qc.invalidateQueries({
          queryKey: ['getNewStatisticsNewStatisticsIdSummary'],
        });
        handleModal({
          isOpen: true,
          contents: `통계 업로드 결과 : 실패 ${res?.data?.result?.failList?.length}건, 성공 ${res?.data?.result?.successList?.length}건`,
          type: 'confirm',
          depth,
        });
        return;
      }
      handleModal({
        isOpen: true,
        contents: '엑셀 업로드에 실패하였습니다.',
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
