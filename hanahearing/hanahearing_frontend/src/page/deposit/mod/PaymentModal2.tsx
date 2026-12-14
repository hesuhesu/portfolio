import { Modal } from 'react-bootstrap';
import { useModal } from '../../../common/hooks/useModal';
import DisplayNumber from '../../../common/component/fields/number/DisplayNumber';
import { usePostDepositSpend } from '../../deposit/hooks/usePostDepositSpend';
import { franchiseCodeAtom, jwtInfo } from '../../../common/state';
import { useAtomValue } from 'jotai';
import useGoToNavigation from '../../../common/hooks/useGoNavigation';

const PaymentModal2 = ({
  franchiseId,
  totalPrice,
  postDepositBalance,
  orderList,
}: {
  franchiseId: number;
  totalPrice: number;
  postDepositBalance: number;
  orderList: number[];
}) => {
  const jwt = useAtomValue(jwtInfo);
  const franchiseCode = useAtomValue(franchiseCodeAtom);
  const { goToNavigation } = useGoToNavigation();
  const { handleModal, resetModal } = useModal();
  const { mutate: postDepositSpend } = usePostDepositSpend();

  const handleCancel = () => resetModal(2);
  const handlePayment = () => {
    if (postDepositBalance - totalPrice < 0) {
      handleModal({
        isOpen: true,
        title: '오류',
        contents: '예치금 잔액이 부족합니다!',
        type: 'error',
        depth: 3,
      });
      return;
    }

    // postDepositSpend(
    //   {
    //     franchiseId: franchiseId,
    //     amount: totalPrice,
    //     userId: Number(jwt?.userId),
    //     refTableName: 'postpaid',
    //     refTablePk: orderList,
    //     taxInvoiceIssued: 'Y',
    //   },
    //   {
    //     onSuccess: () => {},
    //     onError: () => {},
    //   },
    // );
    goToNavigation('deposit/success', {}, true);
  };
  return (
    <>
      <Modal.Header closeButton>
        <Modal.Title>예치금 결제</Modal.Title>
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
            <div className="col-6">현재 보유 예치금</div>
            <div className="col-6 text-end">
              <DisplayNumber value={postDepositBalance} />원
            </div>
          </div>
          <div className="row mt-13px">
            <div className="col-6">결제 후 잔여 예치금</div>
            <div className="col-6 text-end">
              {postDepositBalance - totalPrice >= 0 ? (
                <>
                  <DisplayNumber value={postDepositBalance - totalPrice} />원
                </>
              ) : (
                '잔액 부족'
              )}
            </div>
          </div>
        </div>

        {/* <div className="d-flex align-items-center justify-content-center mb-15px">
          <div className="form-check">
            <input
              className="form-check-input"
              type="checkbox"
              id="flexRadioCheckDefault1"
              checked={issueTaxInvoice}
              onChange={(e) => setIssueTaxInvoice(e.target.checked)}
            />
            <label
              className="form-check-label"
              htmlFor="flexRadioCheckDefault1"
            >
              세금계산서 발행하기
            </label>
          </div>
        </div> */}
      </Modal.Body>
      <Modal.Footer className="alert_footer">
        <button
          className="btn btn-light btn_malert_single w-50 m-0"
          onClick={handleCancel}
        >
          취소
        </button>
        <button
          className="btn btn-primary btn_malert_single w-50 m-0"
          onClick={handlePayment}
        >
          결제
        </button>
      </Modal.Footer>
    </>
  );
};

export default PaymentModal2;
