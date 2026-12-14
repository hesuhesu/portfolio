import { useModal } from '../../../../common/hooks/useModal';
import { OrdersItemReq, PostOrdersApiForm1 } from '../../interface/register';
import InvManagementModalBody from '../../mod/InvManagementModalBody';
import OrderSheetRegisterModal from '../../mod/OrderSheetRegisterModal';

export const useOrderModalHandlers = () => {
  const { handleModal } = useModal();

  const handleProductAdd = (
    basicInfo: PostOrdersApiForm1,
    orderList: OrdersItemReq[],
    setOrderList: React.Dispatch<React.SetStateAction<OrdersItemReq[]>>,
  ) => {
    handleModal({
      isOpen: true,
      title: '주문 등록',
      modalSize: 'lg',
      className: 'my_modal w1200px',
      contents: (
        <InvManagementModalBody
          franchiseId={Number(basicInfo?.franchiseId)}
          orderList={orderList}
          setOrderList={setOrderList}
          onlyOrderRequired
        />
      ),
      type: '',
    });
  };

  const handleWriteOrModify = (
    orderType: string | null,
    item: OrdersItemReq,
    index: number,
    setOrderList: React.Dispatch<React.SetStateAction<OrdersItemReq[]>>,
    quantity: number,
    handleQuantityChange: (delta: number) => any,
  ) => {
    handleModal({
      isOpen: true,
      modalSize: 'lg',
      className: 'my_modal my_modal_pb_0', // className: 'my_modal',
      noHeader: true,
      contents: (
        <OrderSheetRegisterModal
          item={item}
          index={index}
          setOrderList={setOrderList}
          quantity={quantity}
          handleQuantityChange={handleQuantityChange}
        />
      ),
      type: '',
    });
    // if (orderType.includes('귓속형') || orderType.includes('B')) {
    //   handleModal({
    //     isOpen: true,
    //     modalSize: 'lg',
    //     className: 'my_modal',
    //     noHeader: true,
    //     contents: <InnerEarRegisterModal item={item.ordersItemDocumentReq} />,
    //     type: '',
    //   });
    // } else if (orderType.includes('이어몰드')) {
    //   handleModal({
    //     isOpen: true,
    //     modalSize: 'lg',
    //     className: 'my_modal',
    //     noHeader: true,
    //     contents: <EarMoldRegisterModal item={item.ordersItemDocumentReq} />,
    //     type: '',
    //   });
    // }
  };

  return {
    handleProductAdd,
    handleWriteOrModify,
  };
};
