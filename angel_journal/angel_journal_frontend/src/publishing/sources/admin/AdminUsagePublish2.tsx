import React from 'react';
import PageLocalNavPublish from '../../common/components/navigation/PageLocalNavPublish';
import TotalBtnPublish from '../../common/components/button/TotalBtnPublish';
import SingleDatepicker from '../../../common/components/datepicker/SingleDatepicker';
import SelectBoxPublish from '../../common/components/selectbox/SelectBoxPublish';

const AdminUsagePublish2 = () => {
  return (
    <>
      <div className='common_page_wrap2'>
        <PageLocalNavPublish
          menu1='관리자페이지'
          menu2='전국 약품별 이용현황'
        />
        <section className='filter_wrap'>
          <div className='filter_contents line'>
            <span className='filter_text'>대상</span>
            <div className='checkbox_group mr-15px'>
              <input type='checkbox' className='my_checkbox' id='op1' />
              <label htmlFor='op1' className='login_label'>
                유치원
              </label>
            </div>
            <div className='checkbox_group mr-15px'>
              <input type='checkbox' className='my_checkbox' id='op2' />
              <label htmlFor='op2' className='login_label'>
                초등
              </label>
            </div>
            <div className='checkbox_group mr-15px'>
              <input type='checkbox' className='my_checkbox' id='op3' />
              <label htmlFor='op3' className='login_label'>
                중등
              </label>
            </div>
            <div className='checkbox_group mr-15px'>
              <input type='checkbox' className='my_checkbox' id='op4' />
              <label htmlFor='op4' className='login_label'>
                고등
              </label>
            </div>
            <div className='checkbox_group mr-15px'>
              <input type='checkbox' className='my_checkbox' id='op5' />
              <label htmlFor='op5' className='login_label'>
                특수반
              </label>
            </div>
            <div className='checkbox_group mr-15px'>
              <input type='checkbox' className='my_checkbox' id='op6' />
              <label htmlFor='op6' className='login_label'>
                교직원
              </label>
            </div>
            <div className='checkbox_group'>
              <input type='checkbox' className='my_checkbox' id='op7' />
              <label htmlFor='op7' className='login_label'>
                산업체
              </label>
            </div>
          </div>
          <div className='filter_contents line'>
            <span className='filter_text'>성별</span>
            <div className='radio_wrap'>
              <div className='radio_group'>
                <input type='radio' id='op8' name='options1' />
                <label htmlFor='op8'>사용</label>
              </div>
              <div className='radio_group'>
                <input type='radio' id='op9' name='options1' />
                <label htmlFor='op9'>미사용</label>
              </div>
            </div>
          </div>
          <div className='filter_contents line'>
            <span className='filter_text'>약품</span>
            <SelectBoxPublish className='filter_select w-120px mr-10px' />
            <input
              type='text'
              className='my_input w-200px'
              placeholder='검색어를 입력해주세요.'
            />
          </div>
          <div className='filter_contents'>
            <span className='filter_text'>지역</span>
            <SelectBoxPublish className='filter_select w-120px mr-10px' />
            <input
              type='text'
              className='my_input w-200px'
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
          <div className='flex_row_between_center mb-15px'>
            <h3 className='title'>전국 약품별 이용현황</h3>
            <span className='f-222'>
              <b className='f-222'>
                학교수 <span className='point'>100</span> (학생수 남{' '}
                <span className='point'>100</span> / 여{' '}
                <span className='point'>100</span>)
              </b>
              * 년도별로 변경
              <span className='me-15px f-222'>단위:명,회</span>
            </span>
          </div>
          <div className='my_table_wrap total_table_wrap mb-25px'>
            <table className='my_table basic_table pd-0 total_table'>
              <colgroup>
                {/* <col style={{ width: '120px' }} />
                <col style={{ width: '80px' }} />
                <col style={{ width: '160px' }} />
                <col style={{ width: '160px' }} /> */}
                <col />
              </colgroup>
              <thead>
                <tr>
                  <th style={{ width: '120px' }}>학년</th>
                  <th style={{ width: '80px' }}>성별</th>
                  <th style={{ width: '160px' }}>학생수</th>
                  <th style={{ width: '160px' }}>사용횟수</th>
                  <th>비고</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td rowSpan={3}>초등학교</td>
                  <td>남성</td>
                  <td>-</td>
                  <td>-</td>
                  <td className='t-left pe-14px'>비고내용</td>
                </tr>
                <tr>
                  <td>여성</td>
                  <td>1</td>
                  <td>1</td>
                  <td className='t-left pe-14px'>비고내용</td>
                </tr>
                <tr>
                  <th>계</th>
                  <th>1</th>
                  <th>1</th>
                  <th className='t-left pe-14px'>비고내용</th>
                </tr>
                <tr>
                  <td rowSpan={3}>중학교</td>
                  <td>남성</td>
                  <td>-</td>
                  <td>-</td>
                  <td className='t-left pe-14px'>비고내용</td>
                </tr>
                <tr>
                  <td>여성</td>
                  <td>1</td>
                  <td>1</td>
                  <td className='t-left pe-14px'>비고내용</td>
                </tr>
                <tr>
                  <th>계</th>
                  <th>1</th>
                  <th>1</th>
                  <th className='t-left pe-14px'>비고내용</th>
                </tr>
                <tr>
                  <td rowSpan={3}>고등학교</td>
                  <td>남성</td>
                  <td>-</td>
                  <td>-</td>
                  <td className='t-left pe-14px'>비고내용</td>
                </tr>
                <tr>
                  <td>여성</td>
                  <td>1</td>
                  <td>1</td>
                  <td className='t-left pe-14px'>비고내용</td>
                </tr>
                <tr>
                  <th>계</th>
                  <th>1</th>
                  <th>1</th>
                  <th className='t-left pe-14px'>비고내용</th>
                </tr>
                <tr>
                  <td rowSpan={3}>특수반</td>
                  <td>남성</td>
                  <td>-</td>
                  <td>-</td>
                  <td className='t-left pe-14px'>비고내용</td>
                </tr>
                <tr>
                  <td>여성</td>
                  <td>1</td>
                  <td>1</td>
                  <td className='t-left pe-14px'>비고내용</td>
                </tr>
                <tr>
                  <th>계</th>
                  <th>1</th>
                  <th>1</th>
                  <th className='t-left pe-14px'>비고내용</th>
                </tr>
              </tbody>
              <tfoot>
                <tr>
                  <th rowSpan={3}>합계</th>
                  <td>남성</td>
                  <td>-</td>
                  <td>-</td>
                  <td className='t-left pe-14px'>비고내용</td>
                </tr>
                <tr>
                  <td>여성</td>
                  <td>12</td>
                  <td>6</td>
                  <td className='t-left pe-14px'>비고내용</td>
                </tr>
                <tr>
                  <th>계</th>
                  <th>24</th>
                  <th>12</th>
                  <th className='t-left pe-14px'>비고내용</th>
                </tr>
              </tfoot>
            </table>
          </div>
          <div className='flex_row_between'>
            <div className='guide_text_wrap'>
              <div className='guide_icon' />
              <p>안내문구</p>
            </div>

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

export default AdminUsagePublish2;
