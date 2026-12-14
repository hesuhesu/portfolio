import { useMutation, useQueryClient } from '@tanstack/react-query';
import { cancelProductBulkUpdateApi } from '../../../../../api/product/bulkUpdate';
import { useModal } from '../../../../../common/hooks/useModal';

type Options = {
  /** 성공 후 이동 (상세 삭제 시 목록 등) */
  onSuccessNavigate?: () => void;
};

/** 일괄적용 작업 취소 (목록·상세 삭제 버튼) */
export function useCancelProductBulkUpdate(options?: Options) {
  const qc = useQueryClient();
  const { handleModal } = useModal();

  const { mutate } = useMutation({
    mutationFn: (productBulkUpdateId: number) =>
      cancelProductBulkUpdateApi(productBulkUpdateId),
    onSuccess: (res) => {
      if (res?.data?.code === '0000') {
        void qc.invalidateQueries({ queryKey: ['getProductBulkUpdateList'] });
        void qc.invalidateQueries({ queryKey: ['getProductBulkUpdateDetail'] });
        handleModal({
          isOpen: true,
          type: 'confirm',
          contents: res.data.message ?? '삭제되었습니다.',
          closeAction: options?.onSuccessNavigate,
        });
        return;
      }
      handleModal({
        isOpen: true,
        type: 'error',
        contents: res?.data?.message ?? '삭제에 실패했습니다.',
      });
    },
    onError: () => {
      handleModal({
        isOpen: true,
        type: 'error',
        contents: '삭제에 실패했습니다.',
      });
    },
  });

  return { mutate };
}
