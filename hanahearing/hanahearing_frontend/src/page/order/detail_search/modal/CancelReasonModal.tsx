import { useState } from 'react';
import { Modal } from 'react-bootstrap';
import { useModal } from '../../../../common/hooks/useModal';

type Props = {
  ordersItemId: number;
  franchiseId: number;
  ordersId: number;
  onConfirm: (
    ordersItemId: number,
    cancelReason: string,
    franchiseId: number,
    ordersId: number,
  ) => void;
  isPending: boolean;
};

const CancelReasonModal = ({
  ordersItemId,
  franchiseId,
  ordersId,
  onConfirm,
  isPending,
}: Props) => {
  const { resetModal, handleModal } = useModal();
  const [cancelReason, setCancelReason] = useState<string>('');

  const handleClose = () => {
    resetModal(1);
    setCancelReason('');
  };

  const handleSubmit = () => {
    if (!cancelReason.trim()) {
      handleModal({
        isOpen: true,
        type: 'alert',
        contents: '취소 사유를 입력해주세요.',
        depth: 2,
      });
      return;
    }

    resetModal(1);
    onConfirm(ordersItemId, cancelReason.trim(), franchiseId, ordersId);
  };

  return (
    <Modal.Body>
      <div className="mb-3">
        <p className="text-danger f-medium mb-3">
          반드시 가맹점주와 유선 협의 후 취소 처리 바랍니다.
        </p>
        <p className="text-muted f-regular mb-2">
          • 주문 시점 기준 24시간 경과 시 취소가 불가합니다.
        </p>
        <p className="text-muted f-regular mb-3">
          • 취소 불가 건은 가맹점주가 반품 절차로 진행합니다.
        </p>
      </div>

      <div className="mb-3">
        <label className="form-label f-medium">
          취소 사유 <span className="text-danger">*</span>
        </label>
        <textarea
          className="form-control f-regular"
          rows={4}
          placeholder="취소 사유를 입력해주세요"
          value={cancelReason}
          onChange={(e) => setCancelReason(e.target.value)}
          autoFocus
        />
      </div>

      <div className="d-flex justify-content-end gap-2">
        <button
          className="btn btn-light w-80px h-34px"
          onClick={handleClose}
          disabled={isPending}
        >
          닫기
        </button>
        <button
          className="btn btn-light color-4 w-80px h-34px"
          onClick={handleSubmit}
          disabled={isPending}
        >
          {isPending ? '처리중...' : '취소 확정'}
        </button>
      </div>
    </Modal.Body>
  );
};

export default CancelReasonModal;
