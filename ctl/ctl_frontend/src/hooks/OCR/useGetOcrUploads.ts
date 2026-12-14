import { useQuery } from '@tanstack/react-query';
import { GetOcrUploadsApiForm } from '../../interfaces/OCR';
import { getOcrUploadsApi } from '../../apis/OCR';

/**
 * 선적 서류 업로드 목록 조회
 * GET /api/ocr/uploads
 * Hook: useGetOcrUploads
 */
// @preserve-start

const emptyUploadList: GetOcrUploadsForm = {
  contents: [],
  totalCount: 0,
  page: 1,
  size: 15,
  totalPage: 0,
  last: true,
};

export const useGetOcrUploads = (data?: GetOcrUploadsApiForm) => {
  return useQuery({
    queryKey: ['getOcrUploads', data],
    queryFn: () => getOcrUploadsApi(data),
    select: (res) => res?.data?.result ?? emptyUploadList,
  });
};
// @preserve-end;;
