import { useLocation, useParams } from 'react-router-dom';
import { useAtomValue } from 'jotai';
import BasicInfo from './features/BasicInfo';
import OrderHistory from './features/OrderHistory';
import PaymentInfo from './features/PaymentInfo';
import { useGetOrdersFranchiseIdOrdersId } from './hooks/useGetOrdersFranchiseIdOrdersId';
import { useBase64 } from '../../../common/hooks/useBase64';
import { jwtInfo } from '../../../common/state';

const DetailSearch = () => {
  const { decode } = useBase64();
  const jwt = useAtomValue(jwtInfo);
  const { id, franchiseId } = useParams<{ id: string; franchiseId: string }>();

  const ordersId = decode(id ?? '');

  const { data: getOrdersFranchiseIdOrdersId } =
    useGetOrdersFranchiseIdOrdersId(
      decode(franchiseId ?? ''),
      decode(id ?? ''),
    );

  return (
    <>
      <h3 className="page_title mb-20px">주문 상세 조회</h3>
      <BasicInfo getOrdersFranchiseIdOrdersId={getOrdersFranchiseIdOrdersId} />
      <OrderHistory
        getOrdersFranchiseIdOrdersId={getOrdersFranchiseIdOrdersId}
      />
      {jwt?.role !== '4' && (
        <PaymentInfo
          getOrdersFranchiseIdOrdersId={getOrdersFranchiseIdOrdersId}
        />
      )}
    </>
  );
};

export default DetailSearch;
