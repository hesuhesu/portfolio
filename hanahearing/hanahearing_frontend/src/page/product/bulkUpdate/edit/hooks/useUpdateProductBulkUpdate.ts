import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useLocation, useNavigate } from 'react-router-dom';
import { updateProductBulkUpdateApi } from '../../../../../api/product/bulkUpdate';
import { useModal } from '../../../../../common/hooks/useModal';
import { ProductBulkUpdateUpdateReqType } from '../../interface/detail';

/** 일괄적용 수정 — 성공 시 상세로 이동 */
export function useUpdateProductBulkUpdate(productBulkUpdateId: number) {
  const navigate = useNavigate();
  const location = useLocation();
  const URL = process.env.REACT_APP_URL_PATH ?? '';
  const { handleModal } = useModal();
  const qc = useQueryClient();

  const returnSearch = (
    ((location.state as { returnSearch?: string } | null)?.returnSearch ??
      '') as string
  ).trim();

  const { mutate, isPending } = useMutation({
    mutationFn: (data: ProductBulkUpdateUpdateReqType) =>
      updateProductBulkUpdateApi(productBulkUpdateId, data),
    onSuccess: (res) => {
      if (res?.data?.code === '0000') {
        void qc.invalidateQueries({ queryKey: ['getProductBulkUpdateList'] });
        void qc.invalidateQueries({
          queryKey: ['getProductBulkUpdateDetail', productBulkUpdateId],
        });
        handleModal({
          isOpen: true,
          type: 'confirm',
          contents: res.data.message ?? '수정되었습니다.',
          // confirm 단건 모달의「확인」은 close() → closeAction 경로
          closeAction: () => {
            navigate(`${URL}/product/bulk-update/${productBulkUpdateId}`, {
              state: { returnSearch },
            });
          },
        });
        return;
      }
      handleModal({
        isOpen: true,
        type: 'error',
        contents: res?.data?.message ?? '수정에 실패했습니다.',
      });
    },
    onError: () => {
      handleModal({
        isOpen: true,
        type: 'error',
        contents: '수정에 실패했습니다.',
      });
    },
  });

  return { mutate, isPending };
}
