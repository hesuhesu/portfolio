import { useMutation, useQueryClient } from '@tanstack/react-query';
import { PostOcrUploadApiForm } from '../../interfaces/OCR';
import { postOcrUploadApi } from '../../apis/OCR';
import { useModal } from '../../common/hooks/useModal';
import useGoToNavigation from '../../common/hooks/useGoToNavigation';

/**
 * 선적 서류 파일 업로드
 * POST /api/ocr/upload
 * Hook: usePostOcrUpload
 */
// @preserve-start
export const usePostOcrUpload = (depth: number = 8) => {
  const { alertModal, errorModal } = useModal();

  return useMutation({
    mutationFn: async (data?: PostOcrUploadApiForm) => {
      const res = await postOcrUploadApi(data);
      if (res?.data?.code !== '0000') {
        throw new Error(res?.data?.message ?? '저장에 실패했습니다.');
      }
      return (res.data.result ?? {}) as PostOcrUploadForm;
    },
    onSuccess: () => {
      alertModal('저장되었습니다.', depth);
    },
    onError: (err: unknown) => {
      const message =
        err instanceof Error
          ? err.message
          : ((err as { data?: { message?: string } })?.data?.message ??
            '에러가 발생했습니다.');
      errorModal(message, depth);
    },
  });
};
// @preserve-end;;
