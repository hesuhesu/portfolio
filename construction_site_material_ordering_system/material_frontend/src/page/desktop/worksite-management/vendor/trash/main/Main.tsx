import { useParams } from 'react-router-dom';
import Filter from './features/Filter';
import List from './features/List';

const Main = () => {
  const { id } = useParams<{ id: string }>();

  return (
    <>
      <div className='main_contents_sec'>
        <Filter />
        <List />
      </div>
    </>
  );
};

export default Main;
