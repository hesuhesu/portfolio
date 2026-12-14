import LineBarChart2 from '../../../../common/components/chart/LineBarChart2';
import { useGetManageAuthMonthlySession } from '../../../../hooks/계정관리/useGetManageAuthMonthlySession';

const Chart = () => {
  const { data: getManageAuthMonthlySession } =
    useGetManageAuthMonthlySession();
  return (
    <>
      <section className='main_contents mb-20px'>
        <h5 className='sub_title'>이용통계</h5>
        <LineBarChart2 data={getManageAuthMonthlySession} />
      </section>
    </>
  );
};

export default Chart;
