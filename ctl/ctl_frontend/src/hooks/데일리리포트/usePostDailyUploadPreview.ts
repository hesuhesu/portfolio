import { useQuery } from '@tanstack/react-query';
import { postDailyUploadPreviewApi } from '../../apis/데일리리포트';
import { PostDailyUploadPreviewApiForm } from '../../interfaces/데일리리포트';

/**
 * 데일리 리포트 업로드 미리보기
 * POST /api/daily/upload/preview
 * Hook: usePostDailyUploadPreview
 */
// @preserve-start
export const usePostDailyUploadPreview = (
  data?: PostDailyUploadPreviewApiForm,
  previewSession?: number,
) => {
  const file = data?.file;

  return useQuery({
    queryKey: [
      'postDailyUploadPreview',
      previewSession,
      file?.name,
      file?.size,
      file?.lastModified,
    ],
    queryFn: () => postDailyUploadPreviewApi(data),
    enabled: !!file,
    select: (res) => res?.data?.result,
    // meta: { showSpinner: false },
  });
};
// @preserve-end
