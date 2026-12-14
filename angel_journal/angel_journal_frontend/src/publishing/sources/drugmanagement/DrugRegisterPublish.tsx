import React, { useState } from 'react';
import PageLocalNavPublish from '../../common/components/navigation/PageLocalNavPublish';
import { Tab, Tabs } from 'react-bootstrap';
import TotalBtnPublish from '../../common/components/button/TotalBtnPublish';

const DrugRegisterPublish = () => {
  //table 정렬
  const [sortStates, setSortStates] = useState({
    sort1: 'down' as 'down' | 'up',
    sort2: 'down' as 'down' | 'up',
    sort3: 'down' as 'down' | 'up',
    sort4: 'down' as 'down' | 'up',
  });

  const toggleSort = (column: keyof typeof sortStates) => {
    setSortStates((prev) => ({
      ...prev,
      [column]: prev[column] === 'down' ? 'up' : 'down',
    }));
  };

  return (
    <>
      <div className='common_page_wrap2'>
        <PageLocalNavPublish menu1='약품관리' menu2='약품등록' />
        <div className='flex_row_between g-20px'>
          <section className='page_contents_wrap left_sec'>
            <h3 className='title mb-20px'>전체 약품 목록</h3>
            <Tabs defaultActiveKey='tab1' className='my_mini_tabs mb-0px'>
              <Tab eventKey='tab1' title='전체'>
                <div className='flex_row_between mb-20px mt-20px'>
                  <div className='filter_contents'>
                    <span className='filter_text'>검색</span>
                    <input
                      type='text'
                      className='my_input w-230px'
                      placeholder='약품명, 제조사를  입력해주세요.'
                    />
                    <TotalBtnPublish
                      btnText='검색'
                      className='color2 w-70px filter_btn h-44px'
                    />
                  </div>
                  <TotalBtnPublish
                    btnText='+ 의약품 등록 요청'
                    className='color1 w-155px h-44px'
                  />
                </div>
                <div className='my_table_wrap setting_table mb-25px'>
                  <table className='my_table basic_table pd-0'>
                    <colgroup>
                      <col style={{ width: '60px' }} />
                      <col style={{ width: '60px' }} />
                      <col style={{ width: '100px' }} />
                      <col />
                      <col style={{ width: '100px' }} />
                      <col style={{ width: '80px' }} />
                    </colgroup>
                    <thead>
                      <tr>
                        <th>
                          <input type='checkbox' className='my_checkbox' />
                        </th>
                        <th>No.</th>
                        <th>약칭(출력명)</th>
                        <th>정식 약품명</th>
                        <th>규격</th>
                        <th>상세보기</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((item) => (
                        <tr>
                          <td>
                            <input type='checkbox' className='my_checkbox' />
                          </td>
                          <td>{item + 1}</td>
                          <td>은교산</td>
                          <td>한신은교산엑스과립</td>
                          <td>3.5g*120포</td>
                          <td>
                            <button className='detail_btn' />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className='flex_center'>
                  <TotalBtnPublish
                    btnText='선택 등록'
                    className='w-92px h-46px'
                  />
                </div>
              </Tab>
              <Tab eventKey='tab2' title='ㄱ'></Tab>
              <Tab eventKey='tab3' title='ㄴ'></Tab>
              <Tab eventKey='tab4' title='ㄷ'></Tab>
              <Tab eventKey='tab5' title='ㄹ'></Tab>
              <Tab eventKey='tab6' title='ㅁ'></Tab>
              <Tab eventKey='tab7' title='ㅂ'></Tab>
              <Tab eventKey='tab8' title='ㅅ'></Tab>
              <Tab eventKey='tab9' title='ㅇ'></Tab>
              <Tab eventKey='tab10' title='ㅈ'></Tab>
              <Tab eventKey='tab11' title='ㅊ'></Tab>
              <Tab eventKey='tab12' title='ㅋ'></Tab>
              <Tab eventKey='tab13' title='ㅌ'></Tab>
              <Tab eventKey='tab14' title='ㅍ'></Tab>
              <Tab eventKey='tab15' title='ㅎ'></Tab>
            </Tabs>
          </section>
          <section className='page_contents_wrap right_sec'>
            <h3 className='title mb-20px'>
              등록된 학교 약품
              <div className='result_count'>
                <span className='point'>15</span>건
              </div>
            </h3>

            <div className='my_table_wrap drug_table mb-25px'>
              <table className='my_table basic_table pd-0'>
                <colgroup>
                  <col style={{ width: '4.60%' }} />
                  <col style={{ width: '4.60%' }} />
                  <col style={{ width: '9.20%' }} />
                  <col style={{ width: '18.40%' }} />
                  <col style={{ width: '5.52%' }} />
                  <col style={{ width: '9.20%' }} />
                  <col style={{ width: '5.98%' }} />
                  <col style={{ width: '5.98%' }} />
                  <col />
                  <col style={{ width: '80px' }} />
                </colgroup>
                <thead>
                  <tr>
                    <th>
                      <input type='checkbox' className='my_checkbox' />
                    </th>
                    <th>No.</th>
                    <th
                      className={`sort sort_${sortStates.sort1}`}
                      onClick={() => toggleSort('sort1')}
                    >
                      <span>
                        약칭
                        <br />
                        (출력명)
                      </span>
                    </th>
                    <th
                      className={`sort sort_${sortStates.sort2}`}
                      onClick={() => toggleSort('sort2')}
                    >
                      <span>정식 약품명</span>
                    </th>
                    <th>
                      1회
                      <br />
                      사용량
                    </th>
                    <th>단위</th>
                    <th>상세보기</th>
                    <th>구매</th>
                    <th>사용증상</th>
                    <th>수정</th>
                  </tr>
                </thead>
                <tbody>
                  {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13].map(
                    (item) => (
                      <tr>
                        <td>
                          <input type='checkbox' className='my_checkbox' />
                        </td>
                        <td>{item + 1}</td>
                        <td>은교산</td>
                        <td>한신은교산엑스과립</td>
                        <td>10</td>
                        <td>포</td>
                        <td>
                          <button className='detail_btn' />
                        </td>
                        <td>
                          <button className='cart_btn' />
                        </td>
                        <td className='t-left'>사용증상</td>
                        <td>
                          <TotalBtnPublish
                            btnText='수정'
                            className='color3 w-60px h-30px m-auto f-500'
                          />
                        </td>
                      </tr>
                    ),
                  )}
                </tbody>
              </table>
            </div>
            <div className='flex_row_between'>
              <TotalBtnPublish
                btnText='선택 삭제'
                className='line w-95px h-46px'
              />
              <TotalBtnPublish
                btnText='저장'
                className='color1 w-92px h-46px'
              />
            </div>
          </section>
        </div>
      </div>
    </>
  );
};

export default DrugRegisterPublish;
