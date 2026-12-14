import { useMutation } from '@tanstack/react-query';
import { getSpecialsDecisionLogsExportApi } from '../../apis/판단로그';
import { useModal } from '../../common/hooks/useModal';
import { GetSpecialsDecisionLogsExportApiForm } from '../../interfaces/판단로그';

/**
 * 판단로그 목록 엑셀 추출
 * GET /api/specials/decision-logs/export
 * Hook: useGetSpecialsDecisionLogsExport
 */
// @preserve-start
const DECISION_LOG_EXPORT_FILE_NAME = '판단로그목록.xlsx';

/** Blob → 브라우저 파일 다운로드 */
const downloadBlobFile = (blob: Blob, fileName: string) => {
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.URL.revokeObjectURL(url);
};

export const useGetSpecialsDecisionLogsExport = (depth: number = 8) => {
  const { errorModal } = useModal();

  return useMutation({
    mutationFn: (data?: GetSpecialsDecisionLogsExportApiForm) =>
      getSpecialsDecisionLogsExportApi(data),
    onSuccess: (blob: Blob) => {
      downloadBlobFile(blob, DECISION_LOG_EXPORT_FILE_NAME);
    },
    onError: (err: any) => {
      errorModal(err?.message ?? '엑셀 다운로드에 실패했습니다.', depth);
    },
  });
};
// @preserve-end
