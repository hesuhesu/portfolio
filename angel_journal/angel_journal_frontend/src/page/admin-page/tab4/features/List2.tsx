import DisplayNumber from '../../../../common/components/fields/number/DisplayNumber';
import { GetOwnerUserAggregateSearchForm } from '../../../../interface/owner-user-aggregate';

const List2 = ({
  getOwnerUserAggregateSearch,
}: {
  getOwnerUserAggregateSearch: GetOwnerUserAggregateSearchForm;
}) => {
  return (
    <>
      <section className='page_contents_wrap mb-20px'>
        <h3 className='title mb-25px'>접속자 현황</h3>
        <div className='my_table_wrap admin_table_wrap'>
          <table className='my_table basic_table pd-0 total_table'>
            <colgroup></colgroup>
            <thead>
              <tr>
                <th>금일 접속자</th>
                <th>전일 접속자</th>
                <th>현재월 접속자</th>
                <th>올해 접속자</th>
                <th>계</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <DisplayNumber
                    value={
                      getOwnerUserAggregateSearch?.statSummary?.todayVisitors
                    }
                  />{' '}
                  (총 등록인원{' '}
                  {
                    <DisplayNumber
                      value={
                        getOwnerUserAggregateSearch?.statSummary
                          ?.totalRegistered ?? 0
                      }
                    />
                  }
                  명)
                </td>
                <td>
                  <DisplayNumber
                    value={
                      getOwnerUserAggregateSearch?.statSummary
                        ?.yesterdayVisitors
                    }
                  />
                </td>
                <td>
                  <DisplayNumber
                    value={
                      getOwnerUserAggregateSearch?.statSummary
                        ?.thisMonthVisitors
                    }
                  />
                </td>
                <td>
                  <DisplayNumber
                    value={
                      getOwnerUserAggregateSearch?.statSummary?.thisYearVisitors
                    }
                  />
                </td>
                <td>
                  <DisplayNumber
                    value={
                      getOwnerUserAggregateSearch?.statSummary?.totalVisitors
                    }
                  />
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
};

export default List2;
