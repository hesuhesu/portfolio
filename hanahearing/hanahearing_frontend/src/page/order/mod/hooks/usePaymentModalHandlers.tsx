import { useRef, useState } from 'react';
import { useModal } from '../../../../common/hooks/useModal';
import { OrdersItemReq } from '../../interface/register';
import { usePostOrdersPgPaymentInit } from '../../register/hooks/usePostOrdersPgPaymentInit';
import { usePostDepositBalance } from '../../../deposit/hooks/usePostDepositBalance';
import PaymentModal2 from '../PaymentModal2';
import { franchiseCodeAtom } from '../../../../common/state';
import { useAtomValue } from 'jotai';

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
  [key: string]: string;
}

export const usePaymentModalHandlers = (
  franchiseId: number,
  ordersId: number,
  totalPrice: number,
  orderList: OrdersItemReq[],
  mapping: number[],
  onBackBtn?: (franchiseId: number, ordersId: number) => void,
) => {
  const franchiseCode = useAtomValue(franchiseCodeAtom);
  const { handleModal, resetModal } = useModal();
  const { mutate: postOrdersPgPaymentInit } = usePostOrdersPgPaymentInit();
  const { data: postDepositBalance } = usePostDepositBalance(franchiseId);
  const [pgFormValues, setPgFormValues] = useState<PgFormValues | null>(null);
  const isUnmountingRef = useRef(false);
  const navigationSuccessRef = useRef(false);

  const handleBack = () => {
    isUnmountingRef.current = true; // 정상적인 뒤로가기로 표시
    resetModal(1);
  };

  const handleNavigationSuccess = () => {
    navigationSuccessRef.current = true;
  };

  const handleDeposit = () => {
    if (
      postDepositBalance === null ||
      postDepositBalance === undefined ||
      (Array.isArray(postDepositBalance) && postDepositBalance.length === 0)
    ) {
      if (franchiseCode !== 'HH') {
        handleModal({
          isOpen: true,
          title: '오류',
          contents: '예치금 조회에 실패했습니다.',
          type: 'error',
          depth: 3,
        });
        return;
      }
    }
    localStorage.setItem('order_franchiseId', String(franchiseId));
    localStorage.setItem('order_ordersId', String(ordersId));
    localStorage.setItem('order_paymentPrice', String(totalPrice));
    localStorage.setItem('order_paymentMethod', 'D');

    handleModal({
      isOpen: true,
      noHeader: true,
      className: 'modal_alert',
      contents: (
        <PaymentModal2
          franchiseId={franchiseId}
          postDepositBalance={postDepositBalance}
          totalPrice={totalPrice}
          orderList={orderList}
          mapping={mapping}
          onNavigationSuccess={handleNavigationSuccess}
        />
      ),
      type: '',
      depth: 2,
    });
  };

  const handlePg = () => {
    if (totalPrice < 1000) {
      handleModal({
        isOpen: true,
        title: '오류',
        contents: '1000원 미만은 신용 카드 결제가 불가능합니다.',
        type: 'error',
      });
    }
    postOrdersPgPaymentInit(
      {
        ordersId: ordersId,
        goodnameList: orderList.map((o) => o.productName),
        price: `${totalPrice}`,
      },
      {
        onSuccess: (res) => {
          if (res?.data?.code === '0000' && res?.data?.message === 'Success') {
            const result = res.data.result;

            localStorage.setItem('order_franchiseId', String(franchiseId));
            localStorage.setItem('order_ordersId', String(ordersId));
            localStorage.setItem('order_paymentPrice', String(totalPrice));
            localStorage.setItem('order_paymentMethod', 'C');

            setPgFormValues({
              buyeremail: result.buyeremail,
              buyername: result.buyername,
              buyertel: result.buyertel,
              currency: result.currency,
              goodname: result.goodname,
              goodsname: result.goodname,
              gopaymethod: result.gopaymethod,
              mKey: result.mKey,
              mid: result.mid,
              oid: result.oid,
              price: result.price,
              signature: result.signature,
              timestamp: result.timestamp,
              use_chkfake: result.use_chkfake,
              verification: result.verification,
              version: result.version,
              returnUrl: `${process.env.REACT_APP_SERVER_URL}/api/orders/pg/payments/approval`,
              closeUrl: `${process.env.REACT_APP_SERVER_URL}/order/cancel`,
              acceptmethod: 'centerCd(Y)',
            });
          }
        },
        onError: (error) => {
          console.log(error);
        },
      },
    );
  };

  return {
    handleBack,
    handleNavigationSuccess,
    handleDeposit,
    handlePg,
    pgFormValues,
    isUnmountingRef,
    navigationSuccessRef,
  };
};
