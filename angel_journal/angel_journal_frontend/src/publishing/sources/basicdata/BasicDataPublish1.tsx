import React, { useState } from 'react';
import PageLocalNavPublish from '../../common/components/navigation/PageLocalNavPublish';
import SelectBoxPublish from '../../common/components/selectbox/SelectBoxPublish';
import TotalBtnPublish from '../../common/components/button/TotalBtnPublish';
import { Tab, Tabs } from 'react-bootstrap';
import { Tooltip } from 'react-tooltip';

const BasicDataPublish1 = () => {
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
      <Tooltip
        id='my-tooltip'
        place='top'
        opacity={1}
        noArrow={true}
        offset={8}
        className='tooltip_wrap2'
      >
        <div className='stu_count_tooltip'>
          <p>
            1학년 남<span>50</span>&nbsp;여<span>70</span>&nbsp;/&nbsp;2학년 남
            <span>70</span>&nbsp;여<span>53</span>&nbsp;/&nbsp;3학년 남
            <span>60</span>&nbsp;여<span>58</span>&nbsp;/&nbsp;전체 남
            <span>180</span>&nbsp;여<span>181</span>
          </p>
        </div>
      </Tooltip>

      <div className='common_page_wrap2'>
        <PageLocalNavPublish menu1='기본자료' menu2='학생/요보호자 등록' />
        <section className='filter_wrap'>
          <div className='filter_contents'>
            <span className='filter_text'>학년도</span>
            <SelectBoxPublish className='filter_select' />
          </div>
          <div className='filter_contents line'>
            <span className='filter_text'>대상</span>
            <SelectBoxPublish className='filter_select' />
          </div>
          <div className='filter_contents line'>
            <span className='filter_text'>이름</span>
            <input
              type='text'
              className='my_input w-230px'
              placeholder='이름을 입력해주세요.'
            />
          </div>
          <div className='filter_contents'>
            <span className='filter_text'>상태</span>
            <input
              type='text'
              className='my_input w-400px'
              placeholder='건강상태, 주의사항'
            />
            <TotalBtnPublish
              btnText='검색'
              className='color2 w-70px filter_btn'
            />
          </div>
        </section>
        <section className='tab_contents_wrap'>
          <Tabs defaultActiveKey='tab1' className='my_main_tabs'>
            <Tab eventKey='tab1' title='힐링 중학교(중학교)'>
              <div className='flex_row_between mb-15px'>
                <h3 className='title'>
                  학생/요보호자 등록 목록
                  <div className='stu_count' data-tooltip-id='my-tooltip'>
                    <p>
                      1학년 <span>120</span>명
                    </p>
                    <p>
                      2학년 <span>123</span>명
                    </p>
                    <p>
                      3학년 <span>118</span>명
                    </p>
                    <p className='total'>
                      전체 <span>361</span>명
                    </p>
                  </div>
                </h3>
                <div className='flex_row g-6px'>
                  <TotalBtnPublish
                    btnText='일괄 등록'
                    className='line h-36px'
                  />
                  <TotalBtnPublish
                    btnText='개별 등록'
                    className='line h-36px'
                  />
                  <TotalBtnPublish
                    btnText='요보호 등록'
                    className='line h-36px'
                  />
                  <TotalBtnPublish
                    btnText='특수반 등록'
                    className='line h-36px'
                  />
                </div>
              </div>

              <div className='my_table_wrap setting_table mb-25px'>
                <table className='my_table basic_table pd-0'>
                  <colgroup>
                    <col style={{ width: '60px' }} />
                    <col style={{ width: '60px' }} />
                    <col style={{ width: '120px' }} />
                    <col style={{ width: '70px' }} />
                    <col style={{ width: '70px' }} />
                    <col style={{ width: '70px' }} />
                    <col style={{ width: '100px' }} />
                    <col style={{ width: '100px' }} />
                    <col style={{ width: '80px' }} />
                    <col style={{ width: '80px' }} />
                    <col />
                    <col />
                  </colgroup>
                  <thead>
                    <tr>
                      <th>
                        <input type='checkbox' className='my_checkbox' />
                      </th>
                      <th>No.</th>
                      <th>학생개인번호</th>
                      <th>학년</th>
                      <th>반</th>
                      <th>번호</th>
                      <th
                        className={`sort sort_${sortStates.sort1}`}
                        onClick={() => toggleSort('sort1')}
                      >
                        <span>이름</span>
                      </th>
                      <th
                        className={`sort sort_${sortStates.sort2}`}
                        onClick={() => toggleSort('sort2')}
                      >
                        <span>성별</span>
                      </th>
                      <th
                        className={`sort sort_${sortStates.sort3}`}
                        onClick={() => toggleSort('sort3')}
                      >
                        <span>요보호</span>
                      </th>
                      <th
                        className={`sort sort_${sortStates.sort4}`}
                        onClick={() => toggleSort('sort4')}
                      >
                        <span>특수반</span>
                      </th>
                      <th>건강상태</th>
                      <th>주의사항</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className='highlight'>
                      <td>
                        <input type='checkbox' className='my_checkbox' />
                      </td>
                      <td>1</td>
                      <td>2465788</td>
                      <td>1</td>
                      <td>1</td>
                      <td>1</td>
                      <td>박정우(전출)</td>
                      <td>
                        <SelectBoxPublish className='table_select' />
                      </td>
                      <td>
                        <input type='checkbox' className='my_checkbox' />
                      </td>
                      <td>
                        <input type='checkbox' className='my_checkbox' />
                      </td>
                      <td className='t-left pe-14px'>뇌전증</td>
                      <td className='t-left pe-14px'>놀래키기</td>
                    </tr>
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((item) => (
                      <tr>
                        <td>
                          <input type='checkbox' className='my_checkbox' />
                        </td>
                        <td>{item + 1}</td>
                        <td>2465788</td>
                        <td>1</td>
                        <td>1</td>
                        <td>1</td>
                        <td>김동휘</td>
                        <td>
                          <SelectBoxPublish className='table_select' />
                        </td>
                        <td>
                          <input type='checkbox' className='my_checkbox' />
                        </td>
                        <td>
                          <input type='checkbox' className='my_checkbox' />
                        </td>
                        <td className='t-left pe-14px'>뇌전증</td>
                        <td className='t-left pe-14px'>놀래키기</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className='flex_row_between'>
                <div className='flex_row g-8px'>
                  <TotalBtnPublish
                    btnText='선택 삭제'
                    className='line w-92px h-46px'
                  />
                  <TotalBtnPublish
                    btnText='전출'
                    className='color1 w-92px h-46px'
                  />
                  <TotalBtnPublish
                    btnText='전출 취소'
                    className='line w-92px h-46px'
                  />
                </div>
                <div className='flex_row g-8px'>
                  <TotalBtnPublish
                    btnText='엑셀 다운로드'
                    className='excel w-123px h-46px'
                  />
                  <TotalBtnPublish
                    btnText='인쇄'
                    className='line w-92px h-46px'
                  />
                  <TotalBtnPublish
                    btnText='저장'
                    className='color1 w-92px h-46px'
                  />
                </div>
              </div>
            </Tab>
            <Tab eventKey='tab2' title='힐링 중학교(고등학교)'></Tab>
          </Tabs>
        </section>
      </div>
    </>
  );
};

export default BasicDataPublish1;
