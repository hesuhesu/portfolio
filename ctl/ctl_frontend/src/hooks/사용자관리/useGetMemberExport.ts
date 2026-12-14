import { useMutation } from '@tanstack/react-query';
import { GetMemberExportApiForm } from '../../interfaces/사용자관리';
import { getMemberExportApi } from '../../apis/사용자관리';
import { useModal } from '../../common/hooks/useModal';

/**
 * 사용자 목록 엑셀 추출
 * GET /api/member/export
 * Hook: useGetMemberExport
 */
// @preserve-start
const MEMBER_EXPORT_FILE_NAME = '사용자목록.xlsx';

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

export const useGetMemberExport = (depth: number = 8) => {
  const { errorModal } = useModal();

  return useMutation({
    mutationFn: (data?: GetMemberExportApiForm) => getMemberExportApi(data),
    onSuccess: (blob: Blob) => {
      downloadBlobFile(blob, MEMBER_EXPORT_FILE_NAME);
    },
    onError: (err: any) => {
      errorModal(err?.message ?? '엑셀 추출에 실패했습니다.', depth);
    },
  });
};
// @preserve-end
