import React, { useState } from 'react';
import PageLocalNavPublish from '../../common/components/navigation/PageLocalNavPublish';
import SelectBoxPublish from '../../common/components/selectbox/SelectBoxPublish';
import TotalBtnPublish from '../../common/components/button/TotalBtnPublish';
import SingleDatepicker from '../../../common/components/datepicker/SingleDatepicker';

const SearchTotalPublish7 = () => {
  return (
    <>
      <div className='common_page_wrap2'>
        <PageLocalNavPublish menu1='검색/집계' menu2='대기자 전체 명단' />
        <section className='filter_wrap'>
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
            대기자 전체 목록
            <div className='result_count'>
              <span className='point'>10</span>건
            </div>
          </h3>
          <div className='my_table_wrap drug_table2 mb-25px'>
            <table className='my_table basic_table pd-0'>
              <colgroup>
                <col style={{ width: '80px' }} />
                <col style={{ width: '110px' }} />
                <col />
                <col />
                <col />
                <col />
                <col />
                <col />
              </colgroup>
              <thead>
                <tr>
                  <th>
                    <input type='checkbox' className='my_checkbox' />
                  </th>
                  <th>No.</th>
                  <th>일시</th>
                  <th>학년/반</th>
                  <th>번호</th>
                  <th>이름/성별</th>
                  <th>문진표</th>
                  <th>진행상태</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <input type='checkbox' className='my_checkbox' />
                  </td>
                  <td>1</td>
                  <td>
                    <b>2025.05.07</b> 13:01
                  </td>
                  <td>1-1</td>
                  <td>12</td>
                  <td>
                    <div className='flex_center'>
                      <span className='' />
                      김동휘/남성
                    </div>
                  </td>
                  <td>
                    <TotalBtnPublish
                      btnText='문진표 상세보기'
                      className='color3 w-123px h-32px m-auto f-500'
                    />
                  </td>
                  <td>대기</td>
                </tr>
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((item) => (
                  <tr>
                    <td>
                      <input type='checkbox' className='my_checkbox' />
                    </td>
                    <td>{item + 1}</td>
                    <td>
                      <b>2025.05.07</b> 13:01
                    </td>
                    <td>1-1</td>
                    <td>12</td>
                    <td>
                      <div className='flex_center'>
                        <span className='mark1' />
                        김동휘/남성
                      </div>
                    </td>
                    <td>
                      <TotalBtnPublish
                        btnText='문진표 상세보기'
                        className='color3 w-123px h-32px m-auto f-500'
                      />
                    </td>
                    <td>진료완료</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className='flex_row_center'>
            <TotalBtnPublish
              btnText='선택 삭제'
              className='line w-95px h-46px'
            />
          </div>
        </section>
      </div>
    </>
  );
};

export default SearchTotalPublish7;
