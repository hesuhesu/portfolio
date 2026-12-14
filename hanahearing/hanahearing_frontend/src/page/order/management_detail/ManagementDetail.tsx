import { useLocation, useParams } from 'react-router-dom';
import BasicInfo from './features/BasicInfo';
import OrderHistory from './features/OrderHistory';
import PaymentInfo from './features/PaymentInfo';
import { useGetOrdersFranchiseIdOrdersId } from './hooks/useGetOrdersFranchiseIdOrdersId';
import { useBase64 } from '../../../common/hooks/useBase64';

const ManagementDetail = () => {
  const { decode } = useBase64();
  const location = useLocation();
  const { id, franchiseId } = useParams<{ id: string; franchiseId: string }>();
  const { data: getOrdersFranchiseIdOrdersId } =
    useGetOrdersFranchiseIdOrdersId(
      decode(franchiseId ?? ''),
      decode(id ?? ''),
    );

  return (
    <>
      <h3 className="page_title mb-20px">주문관리</h3>

      <BasicInfo getOrdersFranchiseIdOrdersId={getOrdersFranchiseIdOrdersId} />
      <OrderHistory
        getOrdersFranchiseIdOrdersId={getOrdersFranchiseIdOrdersId}
      />
      <PaymentInfo
        getOrdersFranchiseIdOrdersId={getOrdersFranchiseIdOrdersId}
      />
    </>
  );
};

export default ManagementDetail;
