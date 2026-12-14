import { Modal } from 'react-bootstrap';
import { useModal } from '../../../common/hooks/useModal';
import DisplayNumber from '../../../common/component/fields/number/DisplayNumber';
const PaymentModal3 = ({ totalPrice }: { totalPrice: number }) => {
  const { resetModal } = useModal();

  const handleCancel = () => resetModal(2);
  return (
    <>
      <Modal.Header closeButton>
        <Modal.Title>후입금 결제</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <div className="pymt_box1">
          <div>총 결제 금액</div>
          <div>
            <DisplayNumber value={totalPrice} />원
          </div>
        </div>
        <div className="pymt_datam container">
          <div className="row">
            <div className="col-6">후입금 결제 금액</div>
            <div className="col-6 text-end">750,000원</div>
          </div>
        </div>

        <div className="d-flex align-items-center justify-content-center mb-15px">
          <div className="form-check">
            <input
              className="form-check-input"
              type="checkbox"
              value=""
              id="flexRadioCheckDefault1"
            />
            <label
              className="form-check-label"
              htmlFor="flexRadioCheckDefault1"
            >
              세금계산서 발생하기
            </label>
          </div>
        </div>
      </Modal.Body>
      <Modal.Footer className="alert_footer">
        <button
          className="btn btn-light btn_malert_single w-50 m-0"
          onClick={handleCancel}
        >
          취소
        </button>
        <button className="btn btn-primary btn_malert_single w-50 m-0">
          결제
        </button>
      </Modal.Footer>
    </>
  );
};

export default PaymentModal3;
