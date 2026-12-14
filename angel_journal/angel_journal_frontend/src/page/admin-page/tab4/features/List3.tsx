import { Tab, Tabs } from 'react-bootstrap';
import { GetOwnerUserAggregateSearchForm } from '../../../../interface/owner-user-aggregate';
import EmptyTr from '../../../../common/components/EmptyTr';
import React from 'react';

const List3 = ({
  getOwnerUserAggregateSearch,
  realCount,
}: {
  getOwnerUserAggregateSearch: GetOwnerUserAggregateSearchForm;
  realCount: number;
}) => {
  const chunkArray = <T,>(arr: T[], size: number) => {
    const result = [];
    for (let i = 0; i < arr.length; i += size) {
      result.push(arr.slice(i, i + size));
    }
    return result;
  };

  // dailyLogs를 9개씩 나누기
  const dailyChunks = chunkArray(
    getOwnerUserAggregateSearch?.dailyLogs ?? [],
    9,
  );
  return (
    <>
      <section className='tab_contents_wrap'>
        <Tabs defaultActiveKey='tab1' className='my_main_tabs'>
          <Tab eventKey='tab1' title='실시간 접속자 명단'>
            <h3 className='title mb-25px'>
              실시간 접속자 명단(로그인 후 30분 내)
            </h3>
            <div className='my_table_wrap admin_table_wrap'>
              <table className='my_table basic_table pd-0 total_table'>
                <colgroup>
                  <col />
                  <col />
                  <col />
                  <col style={{ width: '200px' }} />
                  <col />
                  <col />
                </colgroup>
                <thead>
                  <tr>
                    <th>금일 접속자</th>
                    <th>지역</th>
                    <th>학교명</th>
                    <th>이름</th>
                    <th>현재페이지</th>
                    <th>접속 브라우저</th>
                  </tr>
                </thead>
                <tbody>
                  {getOwnerUserAggregateSearch?.realtimeUsers?.length > 0 ? (
                    getOwnerUserAggregateSearch?.realtimeUsers?.map((item) => (
                      <tr>
                        <td>{item.ip}</td>
                        <td>{item.region}</td>
                        <td>{item.schoolName}</td>
                        <td>{item.userName}</td>
                        <td>{item.currentSubMenu ?? '메인페이지'}</td>
                        <td>{item.browser}</td>
                      </tr>
                    ))
                  ) : (
                    <EmptyTr colSpan={6} />
                  )}
                </tbody>
              </table>
            </div>
          </Tab>
          <Tab eventKey='tab2' title='일일 접속 집계'>
            <h3 className='title mb-25px'>일일 접속 집계</h3>
            <div className='my_table_wrap admin_table_wrap'>
              <table className='my_table basic_table pd-0 total_table'>
                <colgroup></colgroup>
                <thead>
                  <tr>
                    {Array.from({ length: 9 }, (_, i) => (
                      <>
                        <th style={{ width: '120px' }}>날짜</th>
                        <th>접속자수</th>
                      </>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {dailyChunks.length > 0 ? (
                    dailyChunks.map((chunk, i) => (
                      <tr key={i} className='td_bg'>
                        {chunk.map((item, j) => (
                          <React.Fragment key={j}>
                            <td>{item.date}</td>
                            <td>{item.visitorCount}</td>
                          </React.Fragment>
                        ))}

                        {/* 9개보다 적을 경우 빈 칸 채우기 */}
                        {Array.from({ length: 9 - chunk.length }).map(
                          (_, k) => (
                            <React.Fragment key={k}>
                              <td>-</td>
                              <td>-</td>
                            </React.Fragment>
                          ),
                        )}
                      </tr>
                    ))
                  ) : (
                    <EmptyTr colSpan={18} />
                  )}
                </tbody>
              </table>
            </div>
          </Tab>
        </Tabs>
      </section>
    </>
  );
};

export default List3;
