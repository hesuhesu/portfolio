import { useModal } from '../../../../common/hooks/useModal';
import { OrdersItemReq } from '../../interface/register';
import { usePostOrderDepositPayment } from '../../hooks/usePostOrderDepositPayment';
import { franchiseCodeAtom, jwtInfo } from '../../../../common/state';
import { useAtomValue } from 'jotai';
import useGoToNavigation from '../../../../common/hooks/useGoNavigation';
import { clearOrderDraft } from '../../utils/orderDraftStorage';

export const useDepositPayment = () => {
  const jwt = useAtomValue(jwtInfo);
  const franchiseCode = useAtomValue(franchiseCodeAtom);
  const { goToNavigation } = useGoToNavigation();
  const { handleModal, resetModal } = useModal();
  const { mutate: postOrderDepositPayment } = usePostOrderDepositPayment();

  const handleCancel = () => resetModal(2);

  const handlePayment = (
    franchiseId: number,
    totalPrice: number,
    postDepositBalance: number,
    issueTaxInvoice: boolean,
    onNavigationSuccess?: () => void,
  ) => {
    if (postDepositBalance - totalPrice < 0) {
      if (franchiseCode !== 'HH') {
        handleModal({
          isOpen: true,
          title: '오류',
          contents: '예치금 잔액이 부족합니다!',
          type: 'error',
          depth: 3,
        });
        return;
      }
    }

    const ordersId = Number(localStorage.getItem('order_ordersId'));

    postOrderDepositPayment(
      {
        franchiseId: franchiseId,
        ordersId: ordersId,
        data: {
          paymentAmount: totalPrice,
          userId: Number(jwt?.userId),
          issueTaxInvoice: issueTaxInvoice,
          taxInvoiceReason: '주문 결제',
        },
      },
      {
        onSuccess: (response) => {
          // 결제 정보를 localStorage에 저장 (Success 페이지에서 사용)
          localStorage.setItem(
            'order_paymentId',
            response.data.result.paymentId.toString(),
          );
          localStorage.setItem(
            'order_remainingDeposit',
            response.data.result.remainingDeposit.toString(),
          );
          localStorage.setItem('order_paymentMethod', 'D'); // 예치금 결제
          localStorage.setItem('order_paymentPrice', totalPrice.toString());

          // 임시저장 삭제 (취소 버튼과 동일한 가맹점 draft 삭제)
          clearOrderDraft(franchiseId);

          onNavigationSuccess?.();
          goToNavigation('order/success', {}, true);
        },
        onError: (error) => {
          handleModal({
            isOpen: true,
            title: '결제 실패',
            contents:
              error?.response?.data?.message ||
              '결제 처리 중 오류가 발생했습니다.',
            type: 'error',
            depth: 3,
          });
        },
      },
    );
  };

  return {
    handleCancel,
    handlePayment,
  };
};
