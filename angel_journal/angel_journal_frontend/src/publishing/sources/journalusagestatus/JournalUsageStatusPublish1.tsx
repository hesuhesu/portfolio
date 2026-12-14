import React from 'react';
import TotalBtnPublish from '../../common/components/button/TotalBtnPublish';
import { Tab, Tabs } from 'react-bootstrap';

const JournalUsageStatusPublish1 = () => {
  return (
    <main className='myinfo_wrap journal_usage_wrap'>
      <div className='myinfo_contents_wrap'>
        <div className='myinfo_contents'>
          <h2>일지 사용 현황</h2>
          <Tabs defaultActiveKey='tab1' className='my_mini_tabs mb-0px'>
            <Tab eventKey='tab1' title='충남길초등학교'>
              <h3 className='title underline mt-30px mb-25px'>
                일지 사용자 목록
                <div className='result_count'>
                  <span className='point'>10</span>건
                </div>
              </h3>
              <div className='my_table_wrap popup_table mb-20px'>
                <table className='my_table basic_table'>
                  <colgroup>
                    <col style={{ width: '60px' }} />
                    <col style={{ width: '60px' }} />
                    <col style={{ width: '120px' }} />
                    <col />
                    <col style={{ width: '100px' }} />
                    <col style={{ width: '160px' }} />
                    <col style={{ width: '160px' }} />
                  </colgroup>
                  <thead>
                    <tr>
                      <th>
                        <input type='checkbox' className='my_checkbox' />
                      </th>
                      <th>No.</th>
                      <th>권한</th>
                      <th>ID</th>
                      <th>이름</th>
                      <th>보건실 연락처</th>
                      <th>접속 기록</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <input type='checkbox' className='my_checkbox' />
                      </td>
                      <td>1</td>
                      <td>
                        <div className='flex_row_center_center'>
                          <span className='mark4' />
                          선생님
                        </div>
                      </td>
                      <td>admin1004</td>
                      <td>홍길동</td>
                      <td>010-1111-2222</td>
                      <td className='pd-0px'>
                        <TotalBtnPublish
                          btnText='접속 기록 확인'
                          className='color3 mini_table_btn h-32px w-106px'
                        />
                      </td>
                    </tr>
                    {[1, 2, 3, 4, 5, 6].map((item) => (
                      <tr>
                        <td>
                          <input type='checkbox' className='my_checkbox' />
                        </td>
                        <td>{item + 1}</td>
                        <td>
                          <div className='flex_row_center_center'>
                            <span className='mark5' />
                            선생님
                          </div>
                        </td>
                        <td>admin1004</td>
                        <td>홍길동</td>
                        <td>010-1111-2222</td>
                        <td className='pd-0px'>
                          <TotalBtnPublish
                            btnText='접속 기록 확인'
                            className='color3 mini_table_btn h-32px w-106px'
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className='flex_end g-8px mb-25px'>
                <TotalBtnPublish
                  btnText='내보내기'
                  className='line w-92px h-46px'
                />
                <TotalBtnPublish
                  btnText='권한 양도'
                  className='color2 w-92px h-46px'
                />
              </div>

              <h3 className='title underline mt-30px mb-25px'>
                보건일지 사용 대기자 목록
                <div className='result_count'>
                  <span className='point'>10</span>건
                </div>
              </h3>
              <div className='my_table_wrap popup_table mb-20px'>
                <table className='my_table basic_table'>
                  <colgroup>
                    <col style={{ width: '60px' }} />
                    <col style={{ width: '70px' }} />
                    <col />
                    <col style={{ width: '276px' }} />
                  </colgroup>
                  <thead>
                    <tr>
                      <th>
                        <input type='checkbox' className='my_checkbox' />
                      </th>
                      <th>No.</th>
                      <th>ID</th>
                      <th>이름</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[0, 1, 2, 3, 4, 5, 6].map((item) => (
                      <tr>
                        <td>
                          <input type='checkbox' className='my_checkbox' />
                        </td>
                        <td>{item + 1}</td>
                        <td>admin1004</td>
                        <td>홍길동</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className='flex_end g-8px'>
                <TotalBtnPublish
                  btnText='반려'
                  className='line w-92px h-46px'
                />
                <TotalBtnPublish
                  btnText='승인'
                  className='color2 w-92px h-46px'
                />
              </div>
            </Tab>
            <Tab eventKey='tab2' title='충남고등학교'></Tab>
            <Tab eventKey='tab3' title='화성중학교'></Tab>
            <Tab eventKey='tab4' title='우신초등학교'></Tab>
            <Tab eventKey='tab5' title='힐링고등학교'></Tab>
          </Tabs>
        </div>
      </div>
    </main>
  );
};

export default JournalUsageStatusPublish1;
