import React, { useState } from 'react';
import PageLocalNavPublish from '../../common/components/navigation/PageLocalNavPublish';
import SelectBoxPublish from '../../common/components/selectbox/SelectBoxPublish';
import TotalBtnPublish from '../../common/components/button/TotalBtnPublish';
import SingleDatepicker from '../../../common/components/datepicker/SingleDatepicker';

const SearchTotalPublish6 = () => {
  return (
    <>
      <div className='common_page_wrap2'>
        <PageLocalNavPublish menu1='검색/집계' menu2='행사검색' />
        <section className='filter_wrap'>
          <div className='filter_contents line'>
            <span className='filter_text'>대상</span>
            <SelectBoxPublish className='filter_select w-150px' />
          </div>
          <div className='filter_contents line'>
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
          <div className='filter_contents'>
            <span className='filter_text'>검색</span>
            {/* <SelectBoxPublish className='filter_select w-150px' /> */}
            <input
              type='text'
              className='my_input w-300px'
              placeholder='검색어를 입력해주세요.'
            />
            <TotalBtnPublish
              btnText='검색'
              className='color2 w-70px filter_btn'
            />
          </div>
        </section>
        <section className='page_contents_wrap'>
          <h3 className='title mb-25px'>
            행사 목록
            <div className='result_count'>
              <span className='point'>10</span>건
            </div>
          </h3>
          <div className='my_table_wrap drug_table2 mb-25px'>
            <table className='my_table basic_table pd-0'>
              <colgroup>
                <col style={{ width: '80px' }} />
                <col style={{ width: '160px' }} />
                <col />
                <col />
              </colgroup>
              <thead>
                <tr>
                  <th>No.</th>
                  <th>날짜</th>
                  <th>학교행사</th>
                  <th>보건행사</th>
                </tr>
              </thead>
              <tbody>
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((item) => (
                  <tr>
                    <td>{item}</td>
                    <td>2025.05.07</td>
                    <td className='t-left pe-12px'>학교행사 내용입니다.</td>
                    <td className='t-left pe-12px'>보건행사 내용입니다.</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className='flex_end'>
            <TotalBtnPublish
              btnText='엑셀 다운로드'
              className='excel w-123px h-46px'
            />
          </div>
        </section>
      </div>
    </>
  );
};

export default SearchTotalPublish6;
