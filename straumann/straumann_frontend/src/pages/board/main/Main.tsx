import { useDynamicSearchParams } from '../../../common/hooks/useDynamicSearchParams';
import { useGetBoard } from '../../../hooks/게시판/useGetBoard';
import { defaultGetBoardApiForm } from '../../../interfaces/게시판';
import List from './features/List';

const Main = () => {
  const { searchParams } = useDynamicSearchParams(defaultGetBoardApiForm);
  const { data: getBoard, isFetched } = useGetBoard(searchParams);

  return (
    <>
      {isFetched && (
        <div className='fadeIn-1'>
          <h3 className='title'>게시판</h3>
          <List getBoard={getBoard} searchParams={searchParams} />
        </div>
      )}
    </>
  );
};

export default Main;
