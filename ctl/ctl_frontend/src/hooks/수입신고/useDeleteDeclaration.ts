import { useMutation, useQueryClient } from '@tanstack/react-query';
import { DeleteDeclarationApiForm } from '../../interfaces/수입신고';
import { deleteDeclarationApi } from '../../apis/수입신고';
import { useModal } from '../../common/hooks/useModal';
import { GET_DECLARATION_QUERY_KEY } from './useGetDeclaration';

/**
 * 수입신고 행 삭제 (단건·다건)
 * DELETE /api/declaration
 * Hook: useDeleteDeclaration
 */
// @preserve-start
export const useDeleteDeclaration = (depth: number = 8) => {
  const qc = useQueryClient();
  const { alertModal, errorModal } = useModal();

  return useMutation({
    mutationFn: async (
      data?: DeleteDeclarationApiForm | DeleteDeclarationApiForm[],
    ) => {
      const items = Array.isArray(data) ? data : data ? [data] : [];
      if (!items.length) {
        throw new Error('삭제할 항목이 없습니다.');
      }

      for (const item of items) {
        const res = await deleteDeclarationApi(item);
        if (res?.data?.code !== '0000') {
          throw new Error(res?.data?.message ?? '삭제에 실패했습니다.');
        }
      }
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: GET_DECLARATION_QUERY_KEY });
      alertModal('삭제되었습니다.', depth);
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