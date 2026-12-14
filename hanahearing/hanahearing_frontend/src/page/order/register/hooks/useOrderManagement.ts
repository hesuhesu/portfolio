import { useModal } from '../../../../common/hooks/useModal';
import { OrdersItemReq } from '../../interface/register';

export const useOrderManagement = () => {
  const { handleModal } = useModal();

  const handleDeleteItem = (
    setOrderList: React.Dispatch<React.SetStateAction<OrdersItemReq[]>>,
    setSelectedRows: React.Dispatch<React.SetStateAction<number[]>>,
    index: number,
  ) => {
    handleModal({
      isOpen: true,
      title: '상품 삭제',
      contents: '해당 상품을 삭제하시겠습니까?',
      type: 'warning',
      callback: () => {
        setOrderList((prevList) => {
          const targetItem = prevList[index];
          const serialToClear = targetItem.sortingNumber;

          // 1. 삭제할 항목 제외
          let newList = prevList.filter((_, i) => i !== index);

          if (!serialToClear) return newList; // 시리얼번호 없는 항목이면 그대로 반환

          // 2. 시리얼번호 초기화 + 맨 뒤로 이동
          const itemsToMove: OrdersItemReq[] = [];
          const remainingItems: OrdersItemReq[] = [];

          newList.forEach((item) => {
            if (item.sortingNumber === serialToClear) {
              itemsToMove.push({ ...item, sortingNumber: '' }); // 초기화
            } else {
              remainingItems.push(item);
            }
          });

          // 3. 합치기 (초기화된 항목 맨 뒤로)
          return [...remainingItems, ...itemsToMove];
        });
        setSelectedRows([]);
      },
    });
  };

  const handleCopyOrder = (
    item: OrdersItemReq,
    orderList: OrdersItemReq[],
    setOrderList: React.Dispatch<React.SetStateAction<OrdersItemReq[]>>,
  ) => {
    const newData = {
      ...item,
      productIndex: orderList[orderList.length - 1].productIndex + 1, // 새로운 상품 index
      sortingNumber: '',
    }; // 객체 복사 (얕은 복사로 충분할 경우)

    if (item.earSide !== '-' && item.earSide) {
      if (item.earSide === 'Rt') {
        newData.earSide = 'Lt';
      } else if (item.earSide === 'Lt') {
        newData.earSide = 'Rt';
      }
    }

    setOrderList((prevList) => [...prevList, newData]);
  };

  const handleEarSideChange = (
    orderList: OrdersItemReq[],
    setOrderList: React.Dispatch<React.SetStateAction<OrdersItemReq[]>>,
    index: number,
    value: 'Rt' | 'Lt',
  ) => {
    const updatedList = [...orderList];
    updatedList[index].earSide = value;
    setOrderList(updatedList);
  };

  const handleQuantityChange = (
    setOrderList: React.Dispatch<React.SetStateAction<OrdersItemReq[]>>,
    index: number,
    delta: number,
    preventOptions?: {
      isPrevent: boolean;
      preventMessage: string;
    },
  ) => {
    if (preventOptions && preventOptions.isPrevent) {
      handleModal({
        isOpen: true,
        title: '알림',
        contents: preventOptions.preventMessage,
        type: 'alert',
      });
      return;
    }

    setOrderList((prevList) =>
      prevList.map((item, i) => {
        if (i === index) {
          const newQuantity = Math.max(1, item.quantity + delta); // 수량 음수 방지
          return {
            ...item,
            quantity: newQuantity,
            purchaseTotalPrice: newQuantity * item.purchaseUnitPrice,
          };
        }
        return item;
      }),
    );
  };

  return {
    handleDeleteItem,
    handleCopyOrder,
    handleEarSideChange,
    handleQuantityChange,
  };
};
