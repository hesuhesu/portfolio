import { useEffect } from 'react';
import useGoToNavigation from '../../../../common/hooks/useGoNavigation';

const Cancel = () => {
  const { goToNavigation } = useGoToNavigation();

  const deletePostDeposit = () => {
    localStorage.removeItem('deposit_franchiseId');
    localStorage.removeItem('deposit_paymentPrice');
    localStorage.removeItem('deposit_ordersId');
  };

  const handleGoToOrderList = () => {
    deletePostDeposit();
    goToNavigation('deposit/post_deposit_search', {}, true);
  };

  const franchiseId = localStorage.getItem('deposit_franchiseId') || null;
  const paymentPrice =
    Number(localStorage.getItem('deposit_paymentPrice')) || null;
  const paymentMethod = localStorage.getItem('deposit_paymentMethod') || null;

  useEffect(() => {
    if (!franchiseId || !paymentPrice || !paymentMethod) {
      deletePostDeposit();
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
