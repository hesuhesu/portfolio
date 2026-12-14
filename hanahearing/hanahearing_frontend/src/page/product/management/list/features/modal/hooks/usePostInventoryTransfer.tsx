import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postInventoryTransferApi } from '../../../../../../../api/inventory/inventory';
import { useModal } from '../../../../../../../common/hooks/useModal';

type TransferPayload = {
  inventoryIds: number[];
  toFranchiseId: number;
};

/** 줄바꿈 포함 서버 메시지를 모달에서 그대로 보이게 */
function formatTransferErrorMessage(message: string) {
  return (
    <span
      style={{
        whiteSpace: 'pre-line',
        textAlign: 'left',
        display: 'inline-block',
      }}
    >
      {message}
    </span>
  );
}

/** 재고 이동 mutation — 성공/실패 처리는 훅에서만 수행 */
export default function usePostInventoryTransfer(
  modalDepth = 1,
  onTransferred?: () => void,
) {
  const { handleModal, resetModal } = useModal();
  const qc = useQueryClient();

  const { mutate, isPending } = useMutation({
    mutationFn: (data: TransferPayload) => postInventoryTransferApi(data),
    onSuccess: (r) => {
      const res = r?.data;
      if (res?.code === '0000') {
        const movedCount = res?.result?.items?.length ?? 0;
        resetModal(modalDepth);
        onTransferred?.();
        void qc.invalidateQueries({ queryKey: ['getInventory'] });
        handleModal({
          isOpen: true,
          type: 'confirm',
          contents:
            movedCount > 0
              ? `재고 ${movedCount}건이 이동되었습니다.`
              : '재고가 이동되었습니다.',
          depth: modalDepth,
        });
      } else {
        const msg = res?.message || '재고 이동에 실패했습니다.';
        handleModal({
          isOpen: true,
          type: 'alert',
          contents: formatTransferErrorMessage(msg),
          depth: modalDepth + 1,
        });
      }
    },
    onError: (err: any) => {
      const msg =
        err?.data?.message || err?.message || '재고 이동에 실패했습니다.';
      handleModal({
        isOpen: true,
        type: 'alert',
        contents: formatTransferErrorMessage(msg),
        depth: modalDepth + 1,
      });
    },
  });

  return { mutate, isPending };
}
