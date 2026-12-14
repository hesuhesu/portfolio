import { useState } from 'react';
import { Modal } from 'react-bootstrap';
import usePatchServiceJourneyForceComplete from '../../../hooks/serviceJourney/usePatchServiceJourneyForceComplete';
import { useModal } from '../../../../../../../common/hooks/useModal';
type ServiceJourneyForceCompleteModalInnerProps = {
  stepNo: number;
  customerId: number;
  onAfterComplete?: (completedStepNo: number) => void;
  /**
   * 있으면 기본 force-complete PATCH 대신 호출.
   * 과거 스텝 수정 세션: 초안 체크리스트 저장 후 사유 강제완료.
   */
  submitReason?: (reason: string) => Promise<void>;
};

// 서비스 여정 스텝 강제완료 사유 입력 모달 본문
export default function ServiceJourneyForceCompleteModalInner({
  stepNo,
  customerId,
  onAfterComplete,
  submitReason,
}: ServiceJourneyForceCompleteModalInnerProps) {
  const { resetModal } = useModal();
  const { mutate: patchForceComplete, isPending: forcePending } =
    usePatchServiceJourneyForceComplete(customerId);
  const [reason, setReason] = useState('');
  const [customPending, setCustomPending] = useState(false);
  const trimmedReason = reason.trim();
  const isPending = forcePending || customPending;

  const finishSuccess = () => {
    resetModal(1);
    onAfterComplete?.(stepNo);
  };

  const onConfirm = async () => {
    if (trimmedReason.length === 0) {
      return;
    }
    if (submitReason) {
      setCustomPending(true);
      try {
        await submitReason(trimmedReason);
        finishSuccess();
      } catch {
        // mutation/호출부에서 안내
      } finally {
        setCustomPending(false);
      }
      return;
    }
    patchForceComplete(
      {
        stepNo,
        payload: { reason: trimmedReason },
      },
      {
        onSuccess: () => {
          finishSuccess();
        },
      },
    );
  };

  return (
    <>
      <Modal.Body>
        <p className="f-14 f-semibold color-333 mb-12px">
          필수 항목 미이행 사유
        </p>
        <textarea
          className="form-control h-auto"
          rows={4}
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          placeholder="체크리스트 미충족 사유를 입력해 주세요."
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
          className="btn btn-primary color-3 w-80px btn_sm"
          disabled={isPending || trimmedReason.length === 0}
          onClick={() => {
            void onConfirm();
          }}
        >
          강제 완료
        </button>
      </Modal.Footer>
    </>
  );
}
