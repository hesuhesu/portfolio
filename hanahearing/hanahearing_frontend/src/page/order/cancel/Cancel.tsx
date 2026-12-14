import { useEffect } from 'react';
import useGoToNavigation from '../../../common/hooks/useGoNavigation';
import { usePostOrdersFranchiseIdOrdersIdPayment } from '../success/hooks/usePostOrdersFranchiseIdOrdersIdPayment';

const Cancel = () => {
  const { goToNavigation } = useGoToNavigation();

  const deleteOrder = () => {
    localStorage.removeItem('order_ordersId');
    localStorage.removeItem('order_franchiseId');
    localStorage.removeItem('order_paymentPrice');
    localStorage.removeItem('order_ordersId');
  };
  const handleGoToOrderList = () => {
    deleteOrder();
    goToNavigation('order/management', {}, true);
  };

  const { mutate: postOrdersFranchiseIdOrdersIdPayment } =
    usePostOrdersFranchiseIdOrdersIdPayment();

  const ordersId = localStorage.getItem('order_ordersId') || null;
  const franchiseId = localStorage.getItem('order_franchiseId') || null;
  const paymentPrice =
    Number(localStorage.getItem('order_paymentPrice')) || null;
  const paymentMethod = localStorage.getItem('order_paymentMethod') || null;

  useEffect(() => {
    if (!ordersId || !franchiseId || !paymentPrice || !paymentMethod) {
      deleteOrder();
      localStorage.removeItem('hanahearing_accessToken');
      goToNavigation(
        'login',
        {
          modal: {
            title: '오류',
            contents: '잘못된 접근입니다.',
            type: 'error',
          },
        },
        true,
      );
      return;
    }
    postOrdersFranchiseIdOrdersIdPayment({
      franchiseId: Number(franchiseId),
      ordersId: Number(ordersId),
      data: {
        paymentPrice,
        paymentMethod,
        paymentStatus: 'C',
        remainingDeposit: 0,
        taxInvoiceIssued: 'Y',
      },
    });
  }, []);

  return (
    <>
      <h3 className="page_title mb-20px">주문취소</h3>

      <div className="box_order_complete">
        <img
          className="icon_malert"
          src={process.env.PUBLIC_URL + '/assets/icons/alert_icon_warning.svg'}
          alt=""
        />
        <p className="p_complete_text">주문이 취소되었습니다.</p>
        <div className="btn_complete_outer">
          <button
            className="btn btn-light ms-5px btn_xl"
            onClick={handleGoToOrderList}
          >
            주문목록 돌아가기
          </button>
        </div>
      </div>
    </>
  );
};

export default Cancel;
