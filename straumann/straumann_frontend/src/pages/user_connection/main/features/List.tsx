import dayjs from 'dayjs';
import EmptyTr from '../../../../common/components/EmptyTr';
import { getRoleLabel } from '../../../../common/utils/role';
import { GetManageAuthTodaySessionListForm } from '../../../../interfaces/계정관리';

const List = ({
  getManageAuthTodaySessionList,
}: {
  getManageAuthTodaySessionList: GetManageAuthTodaySessionListForm[];
}) => {
  return (
    <>
      <section className='main_contents'>
        <h5 className='sub_title'>사용자 접속 목록</h5>
        <p className='total mb-10px'>
          검색기록{' '}
          <b className='point'>{getManageAuthTodaySessionList?.length ?? 0}</b>
          건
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
              {getManageAuthTodaySessionList?.length > 0 ? (
                getManageAuthTodaySessionList?.map((item, index) => (
                  <tr key={index}>
                    <td>{index + 1}</td>
                    <td>
                      {item.loginTime
                        ? dayjs(item.loginTime).format('YYYY.MM.DD HH:mm:ss')
                        : '-'}
                    </td>
                    <td>{getRoleLabel(item.role)}</td>
                    <td>{item.uid}</td>
                    <td>{item.name}</td>
                  </tr>
                ))
              ) : (
                <EmptyTr colSpan={5} />
              )}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
};

export default List;
