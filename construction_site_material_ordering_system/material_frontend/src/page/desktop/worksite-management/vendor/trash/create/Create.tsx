import CommonFilter from '../../components/CommonFilter';
import List from './features/List';

const Create = () => {
  return (
    <>
      <div className='main_contents_sec'>
        <CommonFilter activeTab='vendor' />
        <List />
      </div>
    </>
  );
};

export default Create;
