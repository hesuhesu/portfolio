import React, { useState } from 'react';
import PageLocalNavPublish from '../../common/components/navigation/PageLocalNavPublish';
import SelectBoxPublish from '../../common/components/selectbox/SelectBoxPublish';
import TotalBtnPublish from '../../common/components/button/TotalBtnPublish';
import SingleDatepicker from '../../../common/components/datepicker/SingleDatepicker';

const DrugListPublish = () => {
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
      <PageLocalNavPublish menu1='약품관리' menu2='약품현황 및 재고' />
      <section className='filter_wrap'>
        <div className='filter_contents line'>
          <span className='filter_text'>검색</span>
          <SelectBoxPublish className='filter_select w-140px' />
          <input
            type='text'
            className='my_input w-230px me-10px'
            placeholder='검색어를 입력해주세요.'
          />
        </div>
        <div className='filter_contents'>
          <span className='filter_text'>기간</span>
          <SelectBoxPublish className='filter_select w-120px mr-10px' />
          <SelectBoxPublish className='filter_select w-120px mr-10px' />
          <SelectBoxPublish className='filter_select w-120px mr-10px' />
          <div className='input_btn_group g-5px'>
            <div className='flex_row'>
              <div className='input_date_group'>
                <span className='date_icon' />
                <SingleDatepicker
                  className='my_input w-150px h-44px custom-input-form'
                  placeholder='날짜 선택'
                  // value={form.watch('startDate')}
                  // onChange={(date) => form.setValue('startDate', date)}
                />
              </div>
            </div>
            <span className=''>-</span>
            <div className='flex_row'>
              <div className='input_date_group'>
                <span className='date_icon' />
                <SingleDatepicker
                  className='my_input w-150px h-44px custom-input-form'
                  placeholder='날짜 선택'
                  // value={form.watch('endDate')}
                  // onChange={(date) => form.setValue('endDate', date)}
                />
              </div>
            </div>
          </div>
          <TotalBtnPublish
            btnText='검색'
            className='color2 w-70px filter_btn'
          />
        </div>
      </section>
      <section className='page_contents_wrap'>
        <h3 className='title mb-25px'>
          약품현황 및 재고 목록
          <div className='result_count'>
            <span className='point'>10</span>건
          </div>
        </h3>
        <div className='my_table_wrap drug_table2 mb-25px'>
          <table className='my_table basic_table pd-0'>
            <colgroup>
              <col style={{ width: '3.76%' }} />
              <col style={{ width: '3.76%' }} />
              <col style={{ width: '6.45%' }} />
              <col style={{ width: '13.44%' }} />
              <col style={{ width: '5.91%' }} />
              <col style={{ width: '4.30%' }} />
              <col style={{ width: '8.06%' }} />
              <col style={{ width: '6.45%' }} />
              <col style={{ width: '6.45%' }} />
              <col style={{ width: '6.45%' }} />
              <col style={{ width: '8.60%' }} />
              <col style={{ width: '4.30%' }} />
              <col style={{ width: '4.30%' }} />
              <col style={{ width: '4.30%' }} />
              <col style={{ width: '10.75%' }} />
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
                  <span>약칭(출력명)</span>
                </th>
                <th
                  className={`sort sort_${sortStates.sort2}`}
                  onClick={() => toggleSort('sort2')}
                >
                  <span>약품명</span>
                </th>
                <th>사용증상</th>
                <th>단위</th>
                <th>규격</th>
                <th>구매량</th>
                <th>사용량</th>
                <th
                  className={`sort sort_${sortStates.sort3}`}
                  onClick={() => toggleSort('sort3')}
                >
                  <span>현재고</span>
                </th>
                <th
                  className={`sort sort_${sortStates.sort4}_red`}
                  onClick={() => toggleSort('sort4')}
                >
                  <span>사용기한</span>
                </th>
                <th>사용내역</th>
                <th>상세보기</th>
                <th>구매</th>
                <th>비고 </th>
              </tr>
            </thead>
            <tbody>
              <tr className='red'>
                <td>
                  <input type='checkbox' className='my_checkbox' />
                </td>
                <td>1</td>
                <td>은교산</td>
                <td>한신은교산엑스과립</td>
                <td>외상</td>
                <td>포</td>
                <td>3.5g*120포</td>
                <td>200.0</td>
                <td>100.1</td>
                <td>99.9</td>
                <td className='pd-0px lh-100'>
                  2025.07.01
                  <br />
                  2025.07.30
                </td>
                <td>
                  <button className='list_btn' />
                </td>
                <td>
                  <button className='detail_btn' />
                </td>
                <td>
                  <button className='cart_btn' />
                </td>
                <td className='t-left pe-14px'>3.5g*120포</td>
              </tr>
              <tr className='focus'>
                <td>
                  <input type='checkbox' className='my_checkbox' />
                </td>
                <td>2</td>
                <td>은교산</td>
                <td>한신은교산엑스과립</td>
                <td>외상</td>
                <td>포</td>
                <td>3.5g*120포</td>
                <td>200.0</td>
                <td>100.1</td>
                <td>99.9</td>
                <td className='pd-0px lh-100'>
                  2025.07.01
                  <br />
                  2025.07.30
                </td>
                <td>
                  <button className='list_btn' />
                </td>
                <td>
                  <button className='detail_btn' />
                </td>
                <td>
                  <button className='cart_btn' />
                </td>
                <td className='t-left pe-14px'>3.5g*120포</td>
              </tr>
              {[2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((item) => (
                <tr>
                  <td>
                    <input type='checkbox' className='my_checkbox' />
                  </td>
                  <td>{item + 1}</td>
                  <td>은교산</td>
                  <td>한신은교산엑스과립</td>
                  <td>외상</td>
                  <td>포</td>
                  <td>3.5g*120포</td>
                  <td>200.0</td>
                  <td>100.1</td>
                  <td>99.9</td>
                  <td>
                    2025.07.01
                    <br />
                    2025.07.30
                  </td>
                  <td>
                    <button className='list_btn' />
                  </td>
                  <td>
                    <button className='detail_btn' />
                  </td>
                  <td>
                    <button className='cart_btn' />
                  </td>
                  <td className='t-left pe-14px'>3.5g*120포</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className='flex_end g-8px'>
          <TotalBtnPublish
            btnText='엑셀 다운로드'
            className='excel w-123px h-46px'
          />
          <TotalBtnPublish btnText='인쇄' className='line w-95px h-46px' />
          <TotalBtnPublish btnText='재고 수정' className='line w-92px h-46px' />
          <TotalBtnPublish btnText='저장' className='color1 w-92px h-46px' />
        </div>
      </section>
    </div>
  );
};

export default DrugListPublish;
