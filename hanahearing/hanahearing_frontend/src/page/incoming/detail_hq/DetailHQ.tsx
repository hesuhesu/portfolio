import OrderInfo from './features/OrderInfo';
import IncomingDetailInfo from './features/IncomingDetailInfo';
import { useLocation, useParams, useSearchParams } from 'react-router-dom';
import { useGetIncomingIncomingId } from './hooks/useGetIncomingIncomingId';

const DetailHQ = () => {
  const location = useLocation();
  const { id } = useParams<{ id: string }>();
  const { data: getIncomingIncomingId } = useGetIncomingIncomingId(Number(id));

  return (
    <>
      <h3 className="page_title mb-20px">입고 상세</h3>

      <OrderInfo
        data={getIncomingIncomingId}
        franchiseId={location.state?.franchiseId}
      />
      <IncomingDetailInfo data={getIncomingIncomingId} />
    </>
  );
};

export default DetailHQ;
