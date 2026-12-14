import BarChartPublish2 from '../../common/components/charts/BarChartPublish2';

const UserConnectionPublish = () => {
  return (
    <>
      <h3 className='title'>사용자 접속/이용 통계</h3>
      <section className='main_contents mb-20px'>
        <h5 className='sub_title'>이용통계</h5>
        <BarChartPublish2 />
      </section>
      <section className='main_contents'>
        <h5 className='sub_title'>사용자 접속 목록</h5>
        <p className='total mb-10px'>
          검색기록 <b className='point'>20</b>건
        </p>
        <div className='table_wrap max-10 '>
          <table className='my_table mb-20px'>
            <colgroup>
              <col style={{ width: '70px' }} />
              <col style={{ width: '31%' }} />
              <col style={{ width: '24%' }} />
              <col style={{ width: '24%' }} />
              <col />
            </colgroup>
            <thead>
              <tr>
                <th>No.</th>
                <th>접속 일시</th>
                <th>사용자 구분</th>
                <th>아이디</th>
                <th>사용자명</th>
              </tr>
            </thead>
            <tbody>
              {[
                0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17,
              ].map((item) => (
                <tr key={item}>
                  <td>{item + 1}</td>
                  <td>2025.10.21 10:53:32</td>
                  <td>고객</td>
                  <td>a12345</td>
                  <td>홍길동</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
};

export default UserConnectionPublish;
