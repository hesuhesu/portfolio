import { useMutation, useQueryClient } from '@tanstack/react-query';
import { PostDeclarationUploadApiForm } from '../../interfaces/수입신고';
import { postDeclarationUploadApi } from '../../apis/수입신고';
import { useModal } from '../../common/hooks/useModal';
import { GET_DECLARATION_QUERY_KEY } from './useGetDeclaration';

/**
 * 수입신고 엑셀 업로드
 * POST /api/declaration/upload
 * Hook: usePostDeclarationUpload
 */
// @preserve-start
export const usePostDeclarationUpload = (depth: number = 8) => {
  const qc = useQueryClient();
  const { alertModal, errorModal } = useModal();

  return useMutation({
    mutationFn: async (data?: PostDeclarationUploadApiForm) => {
      const res = await postDeclarationUploadApi(data);
      if (res?.data?.code !== '0000') {
        throw new Error(
          res?.data?.message ?? '업로드에 실패했습니다.',
        );
      }
      return res.data.result;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: GET_DECLARATION_QUERY_KEY });
      alertModal('업로드되었습니다.', depth);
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
// @preserve-end
;