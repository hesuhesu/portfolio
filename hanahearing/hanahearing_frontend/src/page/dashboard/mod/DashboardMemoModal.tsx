import Modal from 'react-bootstrap/Modal';
import { MainpageMemo } from '../interface';

type Props = {
  memo: MainpageMemo;
  onConfirmCheck: () => void;
  confirmLoading: boolean;
  onUncheck: () => void;
  uncheckLoading: boolean;
  onCustomerView: () => void;
};

/** 대시보드 캘린더 메모 상세 — 확인·미확인·고객조회 */
export default function DashboardMemoModal({
  memo,
  onConfirmCheck,
  confirmLoading,
  onUncheck,
  uncheckLoading,
  onCustomerView,
}: Props) {
  const showConfirm = memo.isCheck !== true;
  const showUncheck = memo.isCheck === true;

  return (
    <>
      <Modal.Header closeButton>
        <Modal.Title>메모</Modal.Title>
      </Modal.Header>
      <Modal.Body style={{ maxHeight: 'min(60vh, 480px)', overflowY: 'auto' }}>
        <div style={{ whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>
          {memo.memo ?? '-'}
        </div>
      </Modal.Body>
      <Modal.Footer className="d-flex flex-row flex-nowrap justify-content-end align-items-center gap-2 border-top">
        {showConfirm && (
          <button
            type="button"
            className="btn btn-primary flex-shrink-0"
            disabled={confirmLoading || uncheckLoading}
            onClick={onConfirmCheck}
          >
            확인
          </button>
        )}
        {showUncheck && (
          <button
            type="button"
            className="btn btn-dark flex-shrink-0"
            disabled={uncheckLoading || confirmLoading}
            onClick={onUncheck}
          >
            확인취소
          </button>
        )}
        <button
          type="button"
          className="btn btn-dark flex-shrink-0"
          onClick={onCustomerView}
        >
          고객조회
        </button>
      </Modal.Footer>
    </>
  );
}
