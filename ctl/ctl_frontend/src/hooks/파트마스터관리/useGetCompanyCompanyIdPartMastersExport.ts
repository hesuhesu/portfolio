import { useMutation } from '@tanstack/react-query';
import { getCompanyCompanyIdPartMastersExportApi } from '../../apis/파트마스터관리';
import { useModal } from '../../common/hooks/useModal';
import { GetCompanyCompanyIdPartMastersExportApiForm } from '../../interfaces/파트마스터관리';

/**
 * 파트마스터 목록 엑셀 추출
 * GET /api/company/{companyId}/part-masters/export
 * Hook: useGetCompanyCompanyIdPartMastersExport
 */
// @preserve-start
const PART_MASTER_EXPORT_FILE_NAME = '파트마스터목록.xlsx';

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

export const useGetCompanyCompanyIdPartMastersExport = (depth: number = 8) => {
  const { errorModal } = useModal();

  return useMutation({
    mutationFn: (data?: GetCompanyCompanyIdPartMastersExportApiForm) =>
      getCompanyCompanyIdPartMastersExportApi(data),
    onSuccess: (blob: Blob) => {
      downloadBlobFile(blob, PART_MASTER_EXPORT_FILE_NAME);
    },
    onError: (err: any) => {
      errorModal(err?.message ?? '엑셀 다운로드에 실패했습니다.', depth);
    },
  });
};
// @preserve-end
