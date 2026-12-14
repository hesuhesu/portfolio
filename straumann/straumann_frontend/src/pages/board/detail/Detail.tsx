import { useParams } from 'react-router-dom';
import { useGetBoardId } from '../../../hooks/게시판/useGetBoardId';
import List from './features/List';

const Detail = () => {
  const { id } = useParams();

  const { data: getBoardId, isFetched } = useGetBoardId({ id: Number(id) });

  return (
    <>
      {isFetched && (
        <div className='fadeIn-1'>
          <h3 className='title'>게시판</h3>
          <List getBoardId={getBoardId} />
        </div>
      )}
    </>
  );
};

export default Detail;
