import { useMutation, useQueryClient } from '@tanstack/react-query';
import { PostDailyUploadApiForm } from '../../interfaces/데일리리포트';
import { postDailyUploadApi } from '../../apis/데일리리포트';
import { useModal } from '../../common/hooks/useModal';

/**
 * 데일리 리포트 업로드 (즉시 저장)
 * POST /api/daily/upload
 * Hook: usePostDailyUpload
 */
// @preserve-start
export const usePostDailyUpload = (
  depth: number = 8,
  options?: {
    /** 저장 성공 후 화면 상태 초기화 등 */
    onUploaded?: () => void;
  },
) => {
  const qc = useQueryClient();
  const { alertModal, errorModal } = useModal();

  return useMutation({
    mutationFn: (data?: PostDailyUploadApiForm) => postDailyUploadApi(data),

    onSuccess: (res) => {
      qc.invalidateQueries({ queryKey: ['getDaily'] });
      alertModal(res?.data?.message ?? '', depth);
      options?.onUploaded?.();
    },
    onError: (err: any) => {
      errorModal(err?.data?.message ?? '에러가 발생했습니다.', depth);
    },
  });
};
// @preserve-end
