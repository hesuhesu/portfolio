import { Modal } from 'react-bootstrap';
import DisplayNumber from '../../../common/component/fields/number/DisplayNumber';
import { OrdersItemReq } from '../interface/register';
import INIStdPayForm from './INIStdPayForm';
import { useEffect } from 'react';
import { jwtInfo } from '../../../common/state';
import { useAtomValue } from 'jotai';
import { usePaymentModalHandlers } from './hooks/usePaymentModalHandlers';
import { usePaymentScriptLoader } from './hooks/usePaymentScriptLoader';
import { usePaymentCleanup } from './hooks/usePaymentCleanup';

// Extend the Window interface to include INIStdPay
declare global {
  interface Window {
    INIStdPay: {
      pay: (formId: string) => void;
    };
  }
}

const PaymentModal = ({
  franchiseId,
  totalPrice,
  ordersId,
  orderList,
  mapping,
  onBackBtn,
}: {
  franchiseId: number;
  totalPrice: number;
  ordersId: number;
  orderList: OrdersItemReq[];
  mapping: number[];
  onBackBtn?: (franchiseId: number, ordersId: number) => void;
}) => {
  const jwt = useAtomValue(jwtInfo);

  usePaymentScriptLoader();

  const {
    handleBack,
    handleNavigationSuccess,
    handleDeposit,
    handlePg,
    pgFormValues,
    isUnmountingRef,
    navigationSuccessRef,
  } = usePaymentModalHandlers(
    franchiseId,
    ordersId,
    totalPrice,
    orderList,
    mapping,
    onBackBtn,
  );

  const { isUnmountingRef: cleanupRef, navigationSuccessRef: cleanupNavRef } =
    usePaymentCleanup(franchiseId, ordersId, onBackBtn);

  useEffect(() => {
    if (pgFormValues) {
      const raf = requestAnimationFrame(() => {
        const form = document.getElementById('ini_pay_form');
        if (form && window.INIStdPay?.pay) {
          window.INIStdPay.pay('ini_pay_form');
        } else {
          console.error('INIStdPay form or pay function not available.');
        }
      });

      return () => cancelAnimationFrame(raf);
    }
  }, [pgFormValues]);

  return (
    <>
      <Modal.Body>
        <div className="pmt_left">
          <div className="pmt_topsection">결제 화면</div>
          <div></div>
          <div className="pmt_caption">총 결제 금액</div>
          <div className="pmt_amount">
            {jwt?.role !== '3' ? (
              <span>
                <DisplayNumber value={totalPrice} />원
              </span>
            ) : (
              '확인 불가'
            )}
          </div>

          <div className="pmt_btns_caption">결제 방법 선택</div>

          <button className="btn btn-dark btn_pmt" onClick={handleDeposit}>
            <span>
              <img
                className="me-12px"
                src={
                  process.env.PUBLIC_URL + '/assets/icons/icon_pmt_method.svg'
                }
                alt=""
              />
              예치금 결제
            </span>
            <img
              src={process.env.PUBLIC_URL + '/assets/icons/icon_pmt_arrow.svg'}
              alt=""
            />
          </button>

          {/*<button className="btn btn-dark btn_pmt mt-16px" onClick={handlePg}>
            <span>
              <img
                className="me-12px"
                src={
                  process.env.PUBLIC_URL + '/assets/icons/icon_pmt_method.svg'
                }
                alt=""
              />
              신용카드
            </span>
            <img
              src={process.env.PUBLIC_URL + '/assets/icons/icon_pmt_arrow.svg'}
              alt=""
            />
          </button>*/}

          {/* <button
            className="btn btn-dark btn_pmt mt-16px"
            onClick={handlePostDeposit}
          >
            <span>
              <img
                className="me-12px"
                src={
                  process.env.PUBLIC_URL + '/assets/icons/icon_pmt_method.svg'
                }
                alt=""
              />
              후입금 결제
            </span>
            <img
              src={process.env.PUBLIC_URL + '/assets/icons/icon_pmt_arrow.svg'}
              alt=""
            />
          </button> */}
          {/*<div
            className="warning_box d-flex align-items-center"
            style={{
              marginTop: '10px',
              marginRight: '20px',
              left: '-20px',
              height: '50px',
              width: '280px',
            }}
          >
            <img
              src={process.env.PUBLIC_URL + '/assets/icons/img_pop01.svg'}
              alt=""
              style={{ marginLeft: '10px', marginRight: '4.5px' }}
            />
            <span
              style={{
                fontSize: '12px',
                letterSpacing: '0px',
                color: '#755800',
              }}
            >
              예치금 결제는 신한은행과 중개 모듈사를
              <br /> 이용해 처리 예정, PG결제 시스템 사용하지 않음
            </span>
          </div>*/}

          {/* 주문 취소 안내 문구 */}
          <div className="mt-3 p-3 bg-light border rounded">
            <div className="d-flex align-items-start">
              <img
                src={
                  process.env.PUBLIC_URL +
                  '/assets/icons/alert_icon_warning.svg'
                }
                alt=""
                style={{ width: '20px', marginRight: '8px', marginTop: '2px' }}
              />
              <div className="text-muted" style={{ fontSize: '13px' }}>
                <strong>주문 취소 안내</strong>
                <div className="mt-1">
                  주문 취소는 주문 후 24시간 이내 제조사 확인 건에 한해
                  가능합니다.
                  <br />
                  이후에는 반품으로만 처리됩니다.
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="pmt_right">
          <div className="pmt_heading">
            주문 내역
            <button
              className="btn-close btn_close_banner_wht my_pmt_heading_closebtn"
              onClick={handleBack}
            />
          </div>
          <div className="pmt_data container">
            <div className="row">
              <div className="col-7">제품명</div>
              <div className="col-5">금액</div>
            </div>
            {orderList?.map((item: OrdersItemReq, index: number) => (
              <div className="row" key={index}>
                <div className="col-7">
                  {item.productName} ({item.quantity}개)
                </div>
                <div className="col-5">
                  {jwt?.role !== '3' ? (
                    <span>
                      <DisplayNumber
                        value={
                          item.purchaseTotalPrice +
                          (item.hearingAidRoyalty
                            ? item.hearingAidRoyalty * item.quantity
                            : 0)
                        }
                      />
                    </span>
                  ) : (
                    '확인 불가'
                  )}
                </div>
              </div>
            ))}
          </div>
          <div className="pmt_total container">
            <div className="row align-items-center">
              <div className="col-6">총 결제 금액</div>
              <div className="col-6">
                {jwt?.role !== '3' ? (
                  <span>
                    <DisplayNumber value={totalPrice} />원
                  </span>
                ) : (
                  '확인 불가'
                )}
                {/* <DisplayNumber value={totalPrice} />원 */}
              </div>
            </div>
          </div>
        </div>
      </Modal.Body>
      {pgFormValues && <INIStdPayForm values={pgFormValues} />}
    </>
  );
};

export default PaymentModal;
