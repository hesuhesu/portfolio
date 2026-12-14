import { useMutation, useQueryClient } from '@tanstack/react-query';
import { PostOcrApiForm } from '../../interfaces/OCR';
import { postOcrApi } from '../../apis/OCR';
import { useModal } from '../../common/hooks/useModal';
import useGoToNavigation from '../../common/hooks/useGoToNavigation';

/**
 * 선적 서류 OCR 추출
 * POST /api/ocr
 * Hook: usePostOcr
 */
// @preserve-start
export const usePostOcr = (depth: number = 8) => {
  const { errorModal } = useModal();

  return useMutation({
    mutationFn: async (data?: PostOcrApiForm) => {
      const res = await postOcrApi(data);
      if (res?.data?.code !== '0000') {
        throw new Error(res?.data?.message ?? 'OCR 추출에 실패했습니다.');
      }
      return (res.data.result ?? {}) as PostOcrForm;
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
