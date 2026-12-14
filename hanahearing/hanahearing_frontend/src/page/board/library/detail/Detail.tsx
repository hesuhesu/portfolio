import { useParams } from 'react-router-dom';
import { useGetBoardResourceResourcesId } from '../hooks/useGetBoardResourceResourcesId';
import Table from './features/Table';
import Footer from './features/Footer';
import { LoadingWrapper } from '../../../../common/wrapper/LoadingWrapper';

const Detail = () => {
  const { id } = useParams<{ id: string }>();
  const {
    data: getBoardResourceResourcesId,
    isLoading,
    isFetching,
  } = useGetBoardResourceResourcesId(Number(id));

  return (
    <LoadingWrapper isLoading={isLoading || isFetching}>
      <h3 className="page_title mb-20px">자료실 조회</h3>
      <div className="card mycard mb-20px">
        <div className="card-body">
          <div className="d-flex align-items-start justify-content-between">
            <h3 className="card_heading">게시물 상세 조회</h3>
          </div>
          <Table getBoardResourceResourcesId={getBoardResourceResourcesId} />
          <Footer id={String(id)} />
        </div>
      </div>
    </LoadingWrapper>
  );
};

export default Detail;
