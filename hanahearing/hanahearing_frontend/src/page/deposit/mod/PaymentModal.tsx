import { Modal } from 'react-bootstrap';
import { useModal } from '../../../common/hooks/useModal';
import PaymentModal2 from './PaymentModal2';
import DisplayNumber from '../../../common/component/fields/number/DisplayNumber';
import INIStdPayForm from './INIStdPayForm';
import { useEffect, useState } from 'react';
import { usePostDepositBalance } from '../../deposit/hooks/usePostDepositBalance';
import { GetPostpaidFranchiseIdFormItem } from '../interface/post_deposit';

// Extend the Window interface to include INIStdPay
declare global {
  interface Window {
    INIStdPay: {
      pay: (formId: string) => void;
    };
  }
}

interface PgFormValues {
  buyeremail: string;
  buyername: string;
  buyertel: string;
  currency: string;
  goodname: string;
  gopaymethod: string;
  mKey: string;
  mid: string;
  oid: string;
  price: string;
  signature: string;
  timestamp: string;
  use_chkfake: string;
  verification: string;
  version: string;

  [key: string]: string; // Add index signature
}

const PaymentModal = ({
  franchiseId,
  totalPrice,
  orderList,
}: {
  franchiseId: number;
  totalPrice: number;
  orderList: GetPostpaidFranchiseIdFormItem[];
}) => {
  const URL = process.env.REACT_APP_URL_PATH ?? '';
  const { handleModal, resetModal } = useModal();
  const { data: postDepositBalance } = usePostDepositBalance(franchiseId);
  const [pgFormValues, setPgFormValues] = useState<PgFormValues | null>(null);

  // useEffect(() => {
  //   const script = document.createElement('script');
  //   script.src = 'https://stdpay.inicis.com/stdjs/INIStdPay.js';
  //   script.async = true;
  //   script.charset = 'UTF-8';
  //   document.body.appendChild(script);
  //   return () => {
  //     document.body.removeChild(script);
  //   };
  // }, []);

  const handleBack = () => resetModal(1);

  const handleDeposit = () => {
    if (
      postDepositBalance === null ||
      postDepositBalance < totalPrice ||
      (Array.isArray(postDepositBalance) && postDepositBalance.length === 0)
    ) {
      handleModal({
        isOpen: true,
        title: '오류',
        contents: '예치금 조회에 실패했습니다.',
        type: 'error',
        depth: 3,
      });
      return;
    }
    localStorage.setItem(
      'deposit_postpaid_list',
      JSON.stringify(orderList.map((o) => o.hqInvoiceId)),
    );
    localStorage.setItem('deposit_franchiseId', String(franchiseId));
    localStorage.setItem('deposit_paymentPrice', String(totalPrice));
    localStorage.setItem('deposit_paymentMethod', 'D');

    handleModal({
      isOpen: true,
      noHeader: true,
      className: 'modal_alert',
      contents: (
        <PaymentModal2
          franchiseId={franchiseId}
          postDepositBalance={postDepositBalance}
          totalPrice={totalPrice}
          orderList={orderList.map((o) => o.hqInvoiceId)}
        />
      ),
      type: '',
      depth: 2,
    });
  };

  // const handlePg = () => {
  //   if (totalPrice < 1000) {
  //     handleModal({
  //       isOpen: true,
  //       title: '오류',
  //       contents: '1000원 미만은 신용 카드 결제가 불가능합니다.',
  //       type: 'error',
  //     });
  //   }
  //   postPostpaidPgPaymentsInit(
  //     {
  //       postPaidIdList: orderList.map((o) => o.postpaidId),
  //       goodnameList: orderList.map((o) => String(o.postpaidId)),
  //       price: `${totalPrice}`,
  //     },
  //     {
  //       onSuccess: (res) => {
  //         if (res?.data?.code === '0000' && res?.data?.message === 'Success') {
  //           const result = res.data.result;

  //           localStorage.setItem(
  //             'deposit_postpaid_list',
  //             JSON.stringify(orderList.map((o) => o.postpaidId)),
  //           );
  //           localStorage.setItem('deposit_franchiseId', String(franchiseId));
  //           localStorage.setItem('deposit_paymentPrice', String(totalPrice));
  //           localStorage.setItem('deposit_paymentMethod', 'C');

  //           setPgFormValues({
  //             buyeremail: result.buyeremail,
  //             buyername: result.buyername,
  //             buyertel: result.buyertel,
  //             currency: result.currency,
  //             goodname: result.goodname,
  //             goodsname: result.goodname,
  //             gopaymethod: result.gopaymethod,
  //             mKey: result.mKey,
  //             mid: result.mid,
  //             oid: result.oid,
  //             price: result.price,
  //             signature: result.signature,
  //             timestamp: result.timestamp,
  //             use_chkfake: result.use_chkfake,
  //             verification: result.verification,
  //             version: result.version,
  //             // https://b040-183-101-174-140.ngrok-free.app/hanahearing/order/register
  //             // https://did.redcube.pw/hanahearing/api/orders/pg/payments/approval

  //             returnUrl: `${process.env.REACT_APP_SERVER_URL}/api/postpaid/pg/payments/approval`,
  //             // 'https://did.redcube.pw/hanahearing/api/orders/pg/payments/approval',
  //             // 'https://b040-183-101-174-140.ngrok-free.app/hanahearing/order/register',
  //             closeUrl: `${process.env.REACT_APP_SERVER_URL}/deposit/cancel`,
  //             // 'https://did.redcube.pw/hanahearing/order/cancel',
  //             // 'https://b040-183-101-174-140.ngrok-free.app/hanahearing/order/cancel',
  //             acceptmethod: 'centerCd(Y)',
  //           });
  //         }
  //       },
  //       onError: (error) => {
  //         console.log(error);
  //       },
  //     },
  //   );
  // };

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
          <div className="pmt_topsection pointer">
            {/* <img
              className="me-10px"
              src={process.env.PUBLIC_URL + '/assets/icons/pmt_back.jpg'}
              alt=""
              onClick={handleBack}
            /> */}
            결제 화면
          </div>
          <div></div>
          <div className="pmt_caption">총 결제 금액</div>
          <div className="pmt_amount">
            <DisplayNumber value={totalPrice} />원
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

          {/* <button className="btn btn-dark btn_pmt mt-16px" onClick={handlePg}>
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
          </button> */}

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
          <div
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
            {orderList?.map(
              (item: GetPostpaidFranchiseIdFormItem, index: number) => (
                <div className="row" key={index}>
                  <div className="col-7">{item.content} (1개)</div>
                  <div className="col-5">
                    <DisplayNumber value={item.amount} />
                  </div>
                </div>
              ),
            )}
          </div>
          <div className="pmt_total container">
            <div className="row align-items-center">
              <div className="col-6">총 결제 금액</div>
              <div className="col-6">
                <DisplayNumber value={totalPrice} />원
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
