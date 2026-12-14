import React, { useState } from 'react';
import PageLocalNavPublish from '../../common/components/navigation/PageLocalNavPublish';
import SelectBoxPublish from '../../common/components/selectbox/SelectBoxPublish';
import TotalBtnPublish from '../../common/components/button/TotalBtnPublish';
import SingleDatepicker from '../../../common/components/datepicker/SingleDatepicker';
import { Tooltip } from 'react-tooltip';

const ProtectedUserListPublish = () => {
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
      {/* <div
        className='tooltip_wrap tail_top mw-auto'
        style={{ position: 'absolute', right: '5%', bottom: '47%' }}
      >
        <p className='t-center f-400'>3명</p>
      </div> */}
      <Tooltip
        id='my-tooltip'
        place='bottom'
        opacity={1}
        noArrow={true}
        offset={-20}
        className='tooltip_wrap2 tail_top mw-auto'
      >
        <p className='t-center f-400'>3명</p>
      </Tooltip>

      <div className='common_page_wrap2'>
        <PageLocalNavPublish
          menu1='요보호/특수 관리'
          menu2='보건실 이용현황 및 검색'
        />
        <section className='filter_wrap'>
          <div className='filter_contents line'>
            <span className='filter_text'>대상</span>

            <div className='checkbox_group mr-15px'>
              <input type='checkbox' className='my_checkbox' id='op1' />
              <label htmlFor='op1' className='login_label'>
                학생
              </label>
            </div>
            <div className='checkbox_group mr-15px'>
              <input type='checkbox' className='my_checkbox' id='op2' checked />
              <label htmlFor='op2' className='login_label'>
                요보호
              </label>
            </div>
            <div className='checkbox_group mr-15px'>
              <input type='checkbox' className='my_checkbox' id='op3' checked />
              <label htmlFor='op3' className='login_label'>
                특수반
              </label>
            </div>
            <div className='checkbox_group'>
              <input type='checkbox' className='my_checkbox' id='op4' />
              <label htmlFor='op4' className='login_label'>
                교직원
              </label>
            </div>
          </div>
          <div className='filter_contents line'>
            <span className='filter_text'>학급</span>
            <SelectBoxPublish className='filter_select w-120px mr-10px' />
            <SelectBoxPublish className='filter_select w-120px mr-10px' />
            <SelectBoxPublish className='filter_select w-120px mr-10px ' />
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
          </div>
          <div className='filter_contents line'>
            <span className='filter_text'>상세증상</span>
            <input
              type='text'
              className='my_input w-180px'
              placeholder='입력하세요'
            />
          </div>
          <div className='filter_contents'>
            <span className='filter_text'>처치 및 처방/ 이름</span>
            <input
              type='text'
              className='my_input w-260px mr-10px'
              placeholder='입력하세요'
            />
            <input
              type='text'
              className='my_input w-200px'
              placeholder='이름으로 검색'
            />
            <TotalBtnPublish
              btnText='검색'
              className='color2 w-70px filter_btn'
            />
          </div>
        </section>
        <section className='page_contents_wrap'>
          <h3 className='title mb-25px'>
            요보호/특수 보건실 이용현황 목록
            <div className='result_count'>
              <span className='point'>10</span>건
            </div>
          </h3>
          <div className='my_table_wrap drug_table2 mb-25px'>
            <table className='my_table basic_table pd-0'>
              <colgroup>
                <col style={{ width: '3.87%' }} />
                <col style={{ width: '3.87%' }} />
                <col style={{ width: '8.29%' }} />
                <col style={{ width: '6.63%' }} />
                <col style={{ width: '9.94%' }} />
                <col style={{ width: '17.68%' }} />
                <col style={{ width: '26.52%' }} />
                <col style={{ width: '12.15%' }} />
                <col style={{ width: '4.42%' }} />
                <col style={{ width: '6.63%' }} />
              </colgroup>
              <thead>
                <tr>
                  <th>
                    <input type='checkbox' className='my_checkbox' />
                  </th>
                  <th>No.</th>
                  <th>학생개인번호</th>
                  <th
                    className={`sort sort_${sortStates.sort1}`}
                    onClick={() => toggleSort('sort1')}
                  >
                    <span>학년/반</span>
                  </th>
                  <th
                    className={`sort sort_${sortStates.sort2}`}
                    onClick={() => toggleSort('sort2')}
                  >
                    <span>이름/성별</span>
                  </th>
                  <th>증상</th>
                  <th>처치 및 처방</th>
                  <th>일시</th>
                  <th>첨부</th>
                  <th>작성자</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <input type='checkbox' className='my_checkbox' />
                  </td>
                  <td>1</td>
                  <td>2465788</td>
                  <td>1-1</td>
                  <td>
                    <div className='flex_center'>
                      <span className='mark1' />
                      김동휘/남성
                    </div>
                  </td>
                  <td className='t-left'>
                    <div className='flex_row_center_wrap'>
                      <span className='add_text'>
                        빈혈의심
                        <button className='delete_icon' />
                      </span>
                      <span className='add_text'>
                        저림증상
                        <button className='delete_icon' />
                      </span>
                    </div>
                  </td>
                  <td className='t-left'>
                    <div className='flex_row_center_wrap'>
                      <span className='add_text'>
                        보건지도
                        <button className='delete_icon' />
                      </span>
                      <span className='add_text'>
                        침상안전
                        <button className='delete_icon' />
                      </span>
                    </div>
                  </td>
                  <td>
                    <b>2025.05.07</b> 10:18
                  </td>
                  <td>
                    <button className='btn_icon'>
                      <img
                        alt='icon'
                        src={`${import.meta.env.VITE_URL_PATH}/assets/icons/photo-icon-active.svg`}
                      />
                    </button>
                  </td>
                  <td data-tooltip-id='my-tooltip'>관리자</td>
                </tr>

                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((item) => (
                  <tr>
                    <td>
                      <input type='checkbox' className='my_checkbox' />
                    </td>
                    <td>{item + 1}</td>
                    <td>2465788</td>
                    <td>1-1</td>
                    <td>
                      <div className='flex_center'>
                        <span className='mark1' />
                        김동휘/남성
                      </div>
                    </td>
                    <td className='t-left'>
                      <div className='flex_row_center_wrap'>
                        <span className='add_text'>
                          빈혈의심
                          <button className='delete_icon' />
                        </span>
                        <span className='add_text'>
                          저림증상
                          <button className='delete_icon' />
                        </span>
                      </div>
                    </td>
                    <td className='t-left'>
                      <div className='flex_row_center_wrap'>
                        <span className='add_text'>
                          보건지도
                          <button className='delete_icon' />
                        </span>
                        <span className='add_text'>
                          침상안전
                          <button className='delete_icon' />
                        </span>
                      </div>
                    </td>
                    <td>
                      <b>2025.05.07</b> 10:18
                    </td>
                    <td>
                      <button className='btn_icon'>
                        <img
                          alt='icon'
                          src={`${import.meta.env.VITE_URL_PATH}/assets/icons/photo-icon-default.svg`}
                        />
                      </button>
                    </td>
                    <td>관리자</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className='flex_row_between'>
            <TotalBtnPublish
              btnText='선택 삭제'
              className='line w-92px h-46px'
            />

            <div className='flex_row g-8px'>
              <TotalBtnPublish
                btnText='엑셀 다운로드'
                className='excel w-123px h-46px'
              />
              <TotalBtnPublish btnText='인쇄' className='line w-92px h-46px' />
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default ProtectedUserListPublish;
