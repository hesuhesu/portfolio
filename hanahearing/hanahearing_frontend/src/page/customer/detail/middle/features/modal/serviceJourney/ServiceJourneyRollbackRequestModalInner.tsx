import { useState } from 'react';
import { Modal } from 'react-bootstrap';
import usePostServiceJourneyRollbackRequest from '../../../hooks/serviceJourney/usePostServiceJourneyRollbackRequest';
import { useModal } from '../../../../../../../common/hooks/useModal';

type ServiceJourneyRollbackRequestModalInnerProps = {
  stepNo: number;
  customerId: number;
};

/** 가맹 — 본부 롤백 요청 사유 입력 */
export default function ServiceJourneyRollbackRequestModalInner({
  stepNo,
  customerId,
}: ServiceJourneyRollbackRequestModalInnerProps) {
  const { resetModal } = useModal();
  const rollbackMutation = usePostServiceJourneyRollbackRequest(customerId);
  const [reason, setReason] = useState('');
  const trimmedReason = reason.trim();
  const isPending = rollbackMutation.isPending;

  return (
    <>
      <Modal.Body>
        <p className="f-14 color-666 mb-12px">
          {stepNo}단계 수정 기간(7일)이 지났습니다. 본부에 롤백을 요청하려면
          사유를 입력해 주세요.
        </p>
        <p className="f-14 f-semibold color-333 mb-8px">
          요청 사유 <span className="t-red">*</span>
        </p>
        <textarea
          className="form-control h-auto"
          rows={4}
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          placeholder="롤백이 필요한 사유를 입력해 주세요."
          maxLength={1000}
          disabled={isPending}
        />
      </Modal.Body>
      <Modal.Footer className="gap-10px">
        <button
          type="button"
          className="btn btn-light color-4 w-60px h-34px btn_xs"
          disabled={isPending}
          onClick={() => resetModal(1)}
        >
          취소
        </button>
        <button
          type="button"
          className="btn btn-primary color-3 w-100px btn_sm"
          disabled={isPending || trimmedReason.length === 0}
          onClick={() => {
            if (trimmedReason.length === 0) {
              return;
            }
            rollbackMutation.mutate(
              {
                stepNo,
                payload: { requestReason: trimmedReason },
              },
              {
                onSuccess: () => resetModal(1),
              },
            );
          }}
        >
          롤백 요청
        </button>
      </Modal.Footer>
    </>
  );
}
