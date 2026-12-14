import PageLocalNav from '../../../common/components/basic/PageLocalNav';
import Filter from './features/Filter';
import List from './features/List';

const AdminPageTab9 = () => {
  return (
    <>
      <div className='common_page_wrap2'>
        <PageLocalNav menu1='관리자페이지' menu2='말풍선 관리' />
        <Filter />
        <List />
      </div>
    </>
  );
};

export default AdminPageTab9;
