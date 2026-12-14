import { useMutation, useQueryClient } from '@tanstack/react-query';
import { executeProductBulkUpdateApi } from '../../../../../api/product/bulkUpdate';
import { useModal } from '../../../../../common/hooks/useModal';

/** 상세「즉시 적용」— 기존 PENDING 작업 실행 (헤더 신규 없음) */
export function useExecuteProductBulkUpdate() {
  const qc = useQueryClient();
  const { handleModal } = useModal();

  const { mutate, isPending } = useMutation({
    mutationFn: (productBulkUpdateId: number) =>
      executeProductBulkUpdateApi(productBulkUpdateId),
    onSuccess: (res, productBulkUpdateId) => {
      if (res?.data?.code === '0000') {
        void qc.invalidateQueries({ queryKey: ['getProductBulkUpdateList'] });
        void qc.invalidateQueries({
          queryKey: ['getProductBulkUpdateDetail', productBulkUpdateId],
        });
        handleModal({
          isOpen: true,
          type: 'confirm',
          contents: res.data.message ?? '즉시 적용되었습니다.',
        });
        return;
      }
      handleModal({
        isOpen: true,
        type: 'error',
        contents: res?.data?.message ?? '즉시 적용에 실패했습니다.',
      });
    },
    onError: () => {
      handleModal({
        isOpen: true,
        type: 'error',
        contents: '즉시 적용에 실패했습니다.',
      });
    },
  });

  return { mutate, isPending };
}
