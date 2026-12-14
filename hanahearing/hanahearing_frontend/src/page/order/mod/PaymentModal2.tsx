import { useAtomValue } from 'jotai';
import { useState } from 'react';
import { Modal } from 'react-bootstrap';
import DisplayNumber from '../../../common/component/fields/number/DisplayNumber';
import { jwtInfo } from '../../../common/state';
import { OrdersItemReq } from '../interface/register';
import { useDepositPayment } from './hooks/useDepositPayment';

const PaymentModal2 = ({
  franchiseId,
  totalPrice,
  postDepositBalance,
  orderList,
  mapping,
  onNavigationSuccess,
}: {
  franchiseId: number;
  totalPrice: number;
  postDepositBalance: number;
  orderList: OrdersItemReq[];
  mapping: number[];
  onNavigationSuccess?: () => void;
}) => {
  const jwt = useAtomValue(jwtInfo);
  const [issueTaxInvoice, setIssueTaxInvoice] = useState(true);
  const { handleCancel, handlePayment } = useDepositPayment();
  return (
    <>
      <Modal.Header closeButton>
        <Modal.Title>예치금 결제</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <div className="pymt_box1">
          <div>총 결제 금액</div>
          <div>
            {jwt?.role !== '3' ? (
              <span>
                <DisplayNumber value={totalPrice} />원
              </span>
            ) : (
              '확인 불가'
            )}
          </div>
        </div>
        <div className="pymt_datam container">
          <div className="row">
            <div className="col-6">현재 보유 예치금</div>
            <div className="col-6 text-end">
              {jwt?.role !== '3' ? (
                <span>
                  <DisplayNumber value={postDepositBalance} />원
                </span>
              ) : (
                '확인 불가'
              )}
            </div>
          </div>
          <div className="row mt-13px">
            <div className="col-6">결제 후 잔여 예치금</div>
            <div className="col-6 text-end">
              {postDepositBalance - totalPrice >= 0 ? (
                <>
                  {jwt?.role !== '3' ? (
                    <span>
                      <DisplayNumber value={postDepositBalance - totalPrice} />
                      원
                    </span>
                  ) : (
                    '확인 불가'
                  )}
                </>
              ) : (
                '잔액 부족'
              )}
            </div>
          </div>
        </div>

        <div className="d-flex align-items-center justify-content-center mb-15px">
          {/*<div className="form-check">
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
          </div>*/}
        </div>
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
          onClick={() =>
            handlePayment(
              franchiseId,
              totalPrice,
              postDepositBalance,
              issueTaxInvoice,
              onNavigationSuccess,
            )
          }
        >
          결제
        </button>
      </Modal.Footer>
    </>
  );
};

export default PaymentModal2;
