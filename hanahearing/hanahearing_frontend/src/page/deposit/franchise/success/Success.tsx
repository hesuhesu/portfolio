import { useEffect } from 'react';
import useGoToNavigation from '../../../../common/hooks/useGoNavigation';
import { usePostPostpaidPayOffPostpaid } from '../../hooks/usePostPostpaidPayoff';
import { jwtInfo } from '../../../../common/state';
import { useAtomValue } from 'jotai';

const Success = () => {
  const jwt = useAtomValue(jwtInfo);
  const { goToNavigation } = useGoToNavigation();
  const { mutate: postPostpaidPayOffPostpaid } =
    usePostPostpaidPayOffPostpaid();
  const handleGoToPostDepositList = () => {
    deleteOrder();
    goToNavigation('deposit/post_deposit_search', {}, true);
  };

  const deleteOrder = () => {
    localStorage.removeItem('deposit_postpaid_list');
    localStorage.removeItem('deposit_franchiseId');
    localStorage.removeItem('deposit_paymentPrice');
    localStorage.removeItem('deposit_paymentMethod');
  };
  const orderOrdersId = localStorage.getItem('deposit_postpaid_list');
  const postpaidList = orderOrdersId ? JSON.parse(orderOrdersId) : null;

  useEffect(() => {
    if (!orderOrdersId) {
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
    }
    postPostpaidPayOffPostpaid({
      hqInvoiceIds: postpaidList,
      franchiseId:
        localStorage.getItem('deposit_franchiseId') !== null
          ? Number(localStorage.getItem('deposit_franchiseId'))
          : null,
      amount: Number(localStorage.getItem('deposit_paymentPrice')),
      userId: jwt?.userId ? Number(jwt.userId) : null,
    });
  }, []);

  return (
    <>
      <h3 className="page_title mb-20px">후입금 납부</h3>

      <div className="box_order_complete">
        <img
          className="icon_malert"
          src={process.env.PUBLIC_URL + '/assets/icons/alert_icon_ok.svg'}
          alt=""
        />
        <p className="p_complete_text">후입금 납부가 완료되었습니다.</p>
        <div className="btn_complete_outer">
          <button
            className="btn btn-light ms-5px btn_xl"
            onClick={handleGoToPostDepositList}
          >
            후입금 조회 목록 돌아가기
          </button>
        </div>
      </div>
    </>
  );
};

export default Success;
