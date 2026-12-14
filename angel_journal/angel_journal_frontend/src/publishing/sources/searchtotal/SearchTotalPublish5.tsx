import React, { useState } from 'react';
import PageLocalNavPublish from '../../common/components/navigation/PageLocalNavPublish';
import SelectBoxPublish from '../../common/components/selectbox/SelectBoxPublish';
import TotalBtnPublish from '../../common/components/button/TotalBtnPublish';
import SingleDatepicker from '../../../common/components/datepicker/SingleDatepicker';

const SearchTotalPublish5 = () => {
  return (
    <>
      <div className='common_page_wrap2'>
        <PageLocalNavPublish menu1='검색/집계' menu2='질환(병명)별 집계' />
        <section className='filter_wrap'>
          <div className='filter_contents line'>
            <span className='filter_text'>대상</span>
            <SelectBoxPublish className='filter_select w-150px' />
          </div>
          <div className='filter_contents line'>
            <span className='filter_text'>성별</span>
            <div className='radio_wrap'>
              <div className='radio_group'>
                <input type='radio' id='op1' name='options1' />
                <label htmlFor='op1'>사용</label>
              </div>
              <div className='radio_group'>
                <input type='radio' id='op2' name='options1' />
                <label htmlFor='op2'>미사용</label>
              </div>
            </div>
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
            <span className='filter_text'>계통 및 병명</span>
            {/* <SelectBoxPublish className='filter_select w-150px' /> */}
            <button className='health_select_btn'>
              <span>선택</span>
            </button>
            <div></div>
            <TotalBtnPublish
              btnText='검색'
              className='color2 w-70px filter_btn'
            />
          </div>
        </section>
        <section className='page_contents_wrap'>
          <h3 className='title mb-25px'>질환(병명)별 집계 목록</h3>
          <div className='my_table_wrap total_table_wrap mb-25px th-40'>
            <table className='my_table basic_table pd-0 total_table'>
              <colgroup>
                <col />
              </colgroup>
              <thead>
                <tr>
                  <th>학년/반</th>
                  <th>이용횟수(남)</th>
                  <th>이용횟수(여)</th>
                  <th>합계</th>
                </tr>
              </thead>
              <tbody>
                {Array.from({ length: 5 }, (_, i) => (
                  <>
                    {Array.from({ length: 3 }, (_, i) => (
                      <tr>
                        <td>1-{i + 1}</td>
                        <td>2</td>
                        <td>-</td>
                        <td className='f-bold'>10</td>
                      </tr>
                    ))}
                    <tr>
                      <th>{i + 1}학년 계</th>
                      <th>2</th>
                      <th>-</th>
                      <th>10</th>
                    </tr>
                  </>
                ))}
              </tbody>
              <tfoot>
                <tr>
                  <th>전체 합계</th>
                  <th>44</th>
                  <th>-</th>
                  <th>220</th>
                </tr>
              </tfoot>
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

export default SearchTotalPublish5;
