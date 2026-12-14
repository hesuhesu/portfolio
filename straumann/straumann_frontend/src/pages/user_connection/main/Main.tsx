import { useGetManageAuthTodaySessionList } from '../../../hooks/계정관리/useGetManageAuthTodaySessionList';
import Chart from './features/Chart';
import List from './features/List';

const Main = () => {
  const { data: getManageAuthTodaySessionList, isFetched } =
    useGetManageAuthTodaySessionList();

  return (
    <div className={isFetched ? 'fadeIn-1' : ''}>
      <h3 className='title'>사용자 접속/이용 통계</h3>
      <Chart />
      <List getManageAuthTodaySessionList={getManageAuthTodaySessionList} />
    </div>
  );
};

export default Main;
