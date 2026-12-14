import React, { useState } from 'react';
import PageLocalNavPublish from '../../common/components/navigation/PageLocalNavPublish';
import SelectBoxPublish from '../../common/components/selectbox/SelectBoxPublish';
import TotalBtnPublish from '../../common/components/button/TotalBtnPublish';

const BasicDataPublish3 = () => {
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
    <div className='common_page_wrap2'>
      <PageLocalNavPublish menu1='기본자료' menu2='교직원 등록 및 현황' />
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
      <section className='page_contents_wrap'>
        <div className='flex_row_between mb-15px'>
          <h3 className='title'>
            교직원 목록
            <div className='result_count'>
              <span className='point'>10</span>건
            </div>
          </h3>
          <div className='flex_row g-6px'>
            <TotalBtnPublish btnText='일괄 등록' className='line h-36px' />
            <TotalBtnPublish btnText='개별 인원 추가' className='line h-36px' />
          </div>
        </div>
        <div className='my_table_wrap setting_table mb-25px'>
          <table className='my_table basic_table pd-0'>
            <colgroup>
              <col style={{ width: '60px' }} />
              <col style={{ width: '60px' }} />
              <col style={{ width: '100px' }} />
              <col style={{ width: '150px' }} />
              <col style={{ width: '100px' }} />
              <col style={{ width: '100px' }} />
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
                <th
                  className={`sort sort_${sortStates.sort1}`}
                  onClick={() => toggleSort('sort1')}
                >
                  <span>교원/직원</span>
                </th>
                <th
                  className={`sort sort_${sortStates.sort2}`}
                  onClick={() => toggleSort('sort2')}
                >
                  <span>학년-반</span>
                </th>
                <th
                  className={`sort sort_${sortStates.sort3}`}
                  onClick={() => toggleSort('sort3')}
                >
                  <span>이름</span>
                </th>
                <th
                  className={`sort sort_${sortStates.sort4}`}
                  onClick={() => toggleSort('sort4')}
                >
                  <span>성별</span>
                </th>
                <th>요보호</th>
                <th>건강상태</th>
                <th>주의사항</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <input type='checkbox' className='my_checkbox' />
                </td>
                <td>1</td>
                <td>
                  <SelectBoxPublish className='table_select' />
                </td>
                <td>담임</td>
                <td>홍길동</td>
                <td>
                  <SelectBoxPublish className='table_select' />
                </td>
                <td>
                  <input type='checkbox' className='my_checkbox' />
                </td>
                <td className='t-left pe-14px'>뇌전증</td>
                <td className='t-left pe-14px'>놀래키기X</td>
              </tr>
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((item) => (
                <tr>
                  <td>
                    <input type='checkbox' className='my_checkbox' />
                  </td>
                  <td>{item + 1}</td>
                  <td>
                    <SelectBoxPublish className='table_select' />
                  </td>
                  <td>
                    <input
                      type='text'
                      className='my_input table_input'
                      value={'담임선생님'}
                    />
                  </td>
                  <td>홍길동</td>
                  <td>
                    <SelectBoxPublish className='table_select' />
                  </td>
                  <td>
                    <input type='checkbox' className='my_checkbox' />
                  </td>
                  <td className='t-left pe-14px'>뇌전증</td>
                  <td className='t-left pe-14px'>놀래키기X</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className='flex_row_between'>
          <TotalBtnPublish btnText='선택 삭제' className='line w-92px h-46px' />

          <div className='flex_row g-8px'>
            <TotalBtnPublish
              btnText='엑셀 다운로드'
              className='excel w-123px h-46px'
            />
            <TotalBtnPublish btnText='인쇄' className='line w-92px h-46px' />
            <TotalBtnPublish btnText='저장' className='color1 w-92px h-46px' />
          </div>
        </div>
      </section>
    </div>
  );
};

export default BasicDataPublish3;
