import Filter from './features/Filter';
import List from './features/List';

const Tab1 = () => {
  return (
    <>
      <div className='main_contents_sec user-select-none'>
        <Filter />
        <List />
      </div>
    </>
  );
};

export default Tab1;
