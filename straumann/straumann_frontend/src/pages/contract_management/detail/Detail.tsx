import { useParams } from 'react-router-dom';
import { useGetContractDetailId } from '../../../hooks/계약/useGetContractDetailId';
import List from './features/List';

const Detail = () => {
  const { id } = useParams();

  const { data: getContractDetailId, isFetched } = useGetContractDetailId({
    id: Number(id),
  });

  return (
    <>
      {isFetched && (
        <div className='fadeIn-1'>
          <h3 className='title'>계약 상세</h3>
          <List getContractDetailId={getContractDetailId} />
        </div>
      )}
    </>
  );
};

export default Detail;
