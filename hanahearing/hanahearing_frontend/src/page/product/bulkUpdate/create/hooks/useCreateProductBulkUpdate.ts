import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useLocation, useNavigate } from 'react-router-dom';
import { createProductBulkUpdateApi } from '../../../../../api/product/bulkUpdate';
import { useModal } from '../../../../../common/hooks/useModal';
import { ProductBulkUpdateCreateReqType } from '../../interface/create';
import { clearProductBulkUpdateDraft } from '../../utils/bulkUpdateDraftStorage';

/** 일괄적용 등록 — 성공 시 상세로 이동 */
export function useCreateProductBulkUpdate() {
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
    mutationFn: (data: ProductBulkUpdateCreateReqType) =>
      createProductBulkUpdateApi(data),
    onSuccess: (res) => {
      if (res?.data?.code === '0000') {
        const id = res.data.result as number;
        clearProductBulkUpdateDraft();
        void qc.invalidateQueries({ queryKey: ['getProductBulkUpdateList'] });
        handleModal({
          isOpen: true,
          type: 'confirm',
          contents: res.data.message ?? '등록되었습니다.',
          // confirm 단건 모달의「확인」은 close() → closeAction 경로
          closeAction: () => {
            navigate(`${URL}/product/bulk-update/${id}`, {
              state: { returnSearch },
            });
          },
        });
        return;
      }
      handleModal({
        isOpen: true,
        type: 'error',
        contents: res?.data?.message ?? '등록에 실패했습니다.',
      });
    },
    onError: () => {
      handleModal({
        isOpen: true,
        type: 'error',
        contents: '등록에 실패했습니다.',
      });
    },
  });

  return { mutate, isPending };
}
