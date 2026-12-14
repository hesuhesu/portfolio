import BasicInfo from './features/BasicInfo';
import IncomingItem from './features/IncomingItem';
import OrderInfo from './features/OrderInfo';
import { useEffect, useRef, useState } from 'react';
import OrderListBody from '../mod/OrderListBody';
import { useModal } from '../../../common/hooks/useModal';
import { useLocation } from 'react-router-dom';
import { useGetIncomingOrdersIdOrderItems } from './hooks/useGetIncomingOrdersIdOrderItems';
import {
  defaultPostIncomingApiForm,
  PostIncomingApiForm,
} from '../interface/management';
import { jwtInfo } from '../../../common/state';
import { useAtomValue } from 'jotai';
import { jwtUserIdToNumber } from './utils/jwtUserId';

interface Data {
  ordersId: number;
  orderCode: string;
  chargeName: string;
  customerName: string;
  ordersAt: string;
}

const Register = () => {
  const jwt = useAtomValue(jwtInfo);
  const location = useLocation();
  const [registerParams, setRegisterParams] = useState<PostIncomingApiForm>({
    ...defaultPostIncomingApiForm,
    franchiseId: location?.state?.franchiseId,
    userName: jwt?.name ?? null,
    userId: jwtUserIdToNumber(jwt),
  });
  const [incomingId, setIncomingId] = useState<Data | null>(null);
  const selectIncoming = useRef<Data | null>(null);
  const { handleModal } = useModal();

  const { data: getIncomingOrdersIdOrderItems } =
    useGetIncomingOrdersIdOrderItems(incomingId?.ordersId || null);

  useEffect(() => {
    handleOrderListSearch();
  }, []);

  useEffect(() => {
    if (location) {
      setRegisterParams({
        ...registerParams,
        franchiseId: location?.state?.franchiseId,
      });
    }
  }, [location]);

  useEffect(() => {
    setRegisterParams((prev) => ({
      ...prev,
      userId: jwtUserIdToNumber(jwt),
      userName: jwt?.name ?? prev.userName,
    }));
  }, [jwt]);

  const handleOrderListSearch = () => {
    handleModal({
      isOpen: true,
      modalSize: 'lg',
      title: '주문 목록',
      className: 'my_modal',
      contents: (
        <OrderListBody
          franchiseId={location?.state?.franchiseId}
          callback={(num: Data | null) =>
            (selectIncoming.current = num || null)
          }
          selectIncoming={selectIncoming}
          setIncomingId={setIncomingId}
        />
      ),
      type: '',
    });
  };

  return (
    <>
      <h3 className="page_title mb-20px">입고 등록</h3>
      <BasicInfo
        handleOrderListSearch={handleOrderListSearch}
        incomingId={incomingId}
        registerParams={registerParams}
        setRegisterParams={setRegisterParams}
      />
      <IncomingItem
        registerParams={registerParams}
        getIncomingOrdersIdOrderItems={getIncomingOrdersIdOrderItems}
        setRegisterParams={setRegisterParams}
      />
      <OrderInfo
        getIncomingOrdersIdOrderItems={getIncomingOrdersIdOrderItems}
      />
    </>
  );
};

export default Register;
