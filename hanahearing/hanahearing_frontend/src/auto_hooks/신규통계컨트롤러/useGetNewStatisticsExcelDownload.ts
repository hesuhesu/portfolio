import { GetNewStatisticsExcelDownloadApiForm } from '../../auto_interfaces/신규통계컨트롤러';
import { getNewStatisticsExcelDownloadApi } from '../../auto_apis/신규통계컨트롤러';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useModal } from '../../common/hooks/useModal';
import useGoNavigation from '../../common/hooks/useGoNavigation';

/**
 * 신규 통계 엑셀 다운로드
 * GET /api/newStatistics/excel/download
 * Hook: useGetNewStatisticsExcelDownload
 */
export const useGetNewStatisticsExcelDownload = (depth: number = 5) => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  const { goToNavigation } = useGoNavigation();

  return useMutation({
    mutationFn: (data?: GetNewStatisticsExcelDownloadApiForm) =>
      getNewStatisticsExcelDownloadApi(data),

    onSuccess: (res: any) => {
      console.log('res : ', res);
      if (Number(res.status) === 200) {
        const blob = res.data;

        const url = window.URL.createObjectURL(blob);

        const link = document.createElement('a');
        link.href = url;
        link.download = '매출입_통계_데이터.xlsx';

        document.body.appendChild(link);
        link.click();
        link.remove();

        window.URL.revokeObjectURL(url);
        return;
      }
      handleModal({
        isOpen: true,
        contents: '통계 엑셀 다운로드에 실패하였습니다.',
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
