import { useMemo } from 'react';
import { OrdersItemReq } from '../../interface/register';

export const useOrderCalculations = (orderList: OrdersItemReq[]) => {
  const totalQuantity = useMemo(
    () => orderList.reduce((sum, item) => sum + item.quantity, 0),
    [orderList],
  );

  const totalPrice = useMemo(
    () =>
      orderList.reduce(
        (sum, item) =>
          sum +
          item.purchaseTotalPrice +
          item.quantity * (item.hearingAidRoyalty ?? 0),
        0,
      ),
    [orderList],
  );

  return {
    totalQuantity,
    totalPrice,
  };
};
