import React from 'react';
import PageLocalNavPublish from '../../common/components/navigation/PageLocalNavPublish';
import SelectBoxPublish from '../../common/components/selectbox/SelectBoxPublish';
import SingleDatepicker from '../../../common/components/datepicker/SingleDatepicker';
import TotalBtnPublish from '../../common/components/button/TotalBtnPublish';

const AdminTotalPublish3 = () => {
  return (
    <>
      <div className='common_page_wrap2'>
        <PageLocalNavPublish
          menu1='관리자페이지'
          menu2='기간별 처치 누적 집계'
        />
        <section className='filter_wrap'>
          <div className='filter_contents line'>
            <span className='filter_text'>분류</span>
            <div className='radio_wrap'>
              <div className='radio_group'>
                <input type='radio' id='op1' name='options1' />
                <label htmlFor='op1'>전체</label>
              </div>
              <div className='radio_group'>
                <input type='radio' id='op2' name='options1' />
                <label htmlFor='op2'>의약품</label>
              </div>
              <div className='radio_group'>
                <input type='radio' id='op3' name='options1' />
                <label htmlFor='op3'>의약외품</label>
              </div>
            </div>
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
              btnText='1주일'
              className='line w-70px h-44px filter_btn'
            />
            <TotalBtnPublish
              btnText='1개월'
              className='line w-70px h-44px filter_btn me-8px'
            />
            <TotalBtnPublish
              btnText='3개월'
              className='line w-70px h-44px filter_btn me-8px'
            />
            <TotalBtnPublish
              btnText='12개월'
              className='line w-70px h-44px filter_btn me-8px'
            />
            <TotalBtnPublish
              btnText='검색'
              className='color2 w-70px filter_btn'
            />
          </div>
        </section>

        <section className='page_contents_wrap'>
          <h3 className='title mb-25px'>기간별 처치 누적 집계</h3>
          <div className='my_table_wrap total_table_wrap2 th-40'>
            <table className='my_table basic_table pd-0 total_table'>
              <colgroup>
                <col style={{ width: '80px' }} />
                <col style={{ width: '200px' }} />
              </colgroup>
              <thead>
                <tr>
                  <th colSpan={2}>금일 접속자</th>
                  <th colSpan={3}>유치원</th>
                  <th colSpan={3}>초등학교</th>
                  <th colSpan={3}>중학교</th>
                  <th colSpan={3}>고등학교</th>
                  <th colSpan={3}>특수반</th>
                  <th colSpan={3}>교직원</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td colSpan={2}>1,344</td>
                  <td colSpan={3}>247,317명</td>
                  <td colSpan={3}>6,303,262명</td>
                  <td colSpan={3}>3,146,284명</td>
                  <td colSpan={3}>1,982,781명</td>
                  <td colSpan={3}>56,403명</td>
                  <td colSpan={3}>224,390명</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className='my_table_wrap total_table_wrap3 mb-25px '>
            <table className='my_table basic_table pd-0 total_table'>
              <colgroup>
                <col style={{ width: '80px' }} />
                <col style={{ width: '200px' }} />
              </colgroup>

              <thead>
                <tr>
                  <th>분류</th>
                  <th>처치명(약품명)</th>
                  {Array.from({ length: 6 }, (_, i) => (
                    <>
                      <th>횟수</th>
                      <th>횟수대비</th>
                      <th>방문대비</th>
                    </>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td colSpan={2}>합계</td>
                  <td>1</td>
                  <td>0.0%</td>
                  <td>0.0%</td>
                  <td>1</td>
                  <td>0.0%</td>
                  <td>0.0%</td>
                  <td>1</td>
                  <td>0.0%</td>
                  <td>0.0%</td>
                  <td>1</td>
                  <td>0.0%</td>
                  <td>0.0%</td>
                  <td>1</td>
                  <td>0.0%</td>
                  <td>0.0%</td>
                  <td>1</td>
                  <td>0.0%</td>
                  <td>0.0%</td>
                </tr>
                <tr>
                  <td rowSpan={9}>기본처치</td>
                  <td>드레싱</td>
                  <td>1</td>
                  <td>0.0%</td>
                  <td>0.0%</td>
                  <td>1</td>
                  <td>0.0%</td>
                  <td>0.0%</td>
                  <td>1</td>
                  <td>0.0%</td>
                  <td>0.0%</td>
                  <td>1</td>
                  <td>0.0%</td>
                  <td>0.0%</td>
                  <td>1</td>
                  <td>0.0%</td>
                  <td>0.0%</td>
                  <td>1</td>
                  <td>0.0%</td>
                  <td>0.0%</td>
                </tr>
                <tr>
                  <td>냉찜질</td>
                  <td>1</td>
                  <td>0.0%</td>
                  <td>0.0%</td>
                  <td>1</td>
                  <td>0.0%</td>
                  <td>0.0%</td>
                  <td>1</td>
                  <td>0.0%</td>
                  <td>0.0%</td>
                  <td>1</td>
                  <td>0.0%</td>
                  <td>0.0%</td>
                  <td>1</td>
                  <td>0.0%</td>
                  <td>0.0%</td>
                  <td>1</td>
                  <td>0.0%</td>
                  <td>0.0%</td>
                </tr>
                <tr>
                  <td>온찜질</td>
                  <td>1</td>
                  <td>0.0%</td>
                  <td>0.0%</td>
                  <td>1</td>
                  <td>0.0%</td>
                  <td>0.0%</td>
                  <td>1</td>
                  <td>0.0%</td>
                  <td>0.0%</td>
                  <td>1</td>
                  <td>0.0%</td>
                  <td>0.0%</td>
                  <td>1</td>
                  <td>0.0%</td>
                  <td>0.0%</td>
                  <td>1</td>
                  <td>0.0%</td>
                  <td>0.0%</td>
                </tr>
                <tr>
                  <td>보건지도</td>
                  <td>1</td>
                  <td>0.0%</td>
                  <td>0.0%</td>
                  <td>1</td>
                  <td>0.0%</td>
                  <td>0.0%</td>
                  <td>1</td>
                  <td>0.0%</td>
                  <td>0.0%</td>
                  <td>1</td>
                  <td>0.0%</td>
                  <td>0.0%</td>
                  <td>1</td>
                  <td>0.0%</td>
                  <td>0.0%</td>
                  <td>1</td>
                  <td>0.0%</td>
                  <td>0.0%</td>
                </tr>
                <tr>
                  <td>침상안정</td>
                  <td>1</td>
                  <td>0.0%</td>
                  <td>0.0%</td>
                  <td>1</td>
                  <td>0.0%</td>
                  <td>0.0%</td>
                  <td>1</td>
                  <td>0.0%</td>
                  <td>0.0%</td>
                  <td>1</td>
                  <td>0.0%</td>
                  <td>0.0%</td>
                  <td>1</td>
                  <td>0.0%</td>
                  <td>0.0%</td>
                  <td>1</td>
                  <td>0.0%</td>
                  <td>0.0%</td>
                </tr>
                <tr>
                  <td>건강상담</td>
                  <td>1</td>
                  <td>0.0%</td>
                  <td>0.0%</td>
                  <td>1</td>
                  <td>0.0%</td>
                  <td>0.0%</td>
                  <td>1</td>
                  <td>0.0%</td>
                  <td>0.0%</td>
                  <td>1</td>
                  <td>0.0%</td>
                  <td>0.0%</td>
                  <td>1</td>
                  <td>0.0%</td>
                  <td>0.0%</td>
                  <td>1</td>
                  <td>0.0%</td>
                  <td>0.0%</td>
                </tr>
                <tr>
                  <td>병원이송</td>
                  <td>1</td>
                  <td>0.0%</td>
                  <td>0.0%</td>
                  <td>1</td>
                  <td>0.0%</td>
                  <td>0.0%</td>
                  <td>1</td>
                  <td>0.0%</td>
                  <td>0.0%</td>
                  <td>1</td>
                  <td>0.0%</td>
                  <td>0.0%</td>
                  <td>1</td>
                  <td>0.0%</td>
                  <td>0.0%</td>
                  <td>1</td>
                  <td>0.0%</td>
                  <td>0.0%</td>
                </tr>
                <tr>
                  <td>V/S 척도</td>
                  <td>1</td>
                  <td>0.0%</td>
                  <td>0.0%</td>
                  <td>1</td>
                  <td>0.0%</td>
                  <td>0.0%</td>
                  <td>1</td>
                  <td>0.0%</td>
                  <td>0.0%</td>
                  <td>1</td>
                  <td>0.0%</td>
                  <td>0.0%</td>
                  <td>1</td>
                  <td>0.0%</td>
                  <td>0.0%</td>
                  <td>1</td>
                  <td>0.0%</td>
                  <td>0.0%</td>
                </tr>
                <tr>
                  <td>통증척도</td>
                  <td>1</td>
                  <td>0.0%</td>
                  <td>0.0%</td>
                  <td>1</td>
                  <td>0.0%</td>
                  <td>0.0%</td>
                  <td>1</td>
                  <td>0.0%</td>
                  <td>0.0%</td>
                  <td>1</td>
                  <td>0.0%</td>
                  <td>0.0%</td>
                  <td>1</td>
                  <td>0.0%</td>
                  <td>0.0%</td>
                  <td>1</td>
                  <td>0.0%</td>
                  <td>0.0%</td>
                </tr>

                <tr className='line'>
                  <td rowSpan={9999}>
                    의약품
                    <br />/<br />
                    의약외품
                  </td>
                  <td>
                    <span className='add_text'>
                      개비스콘현탁액
                      <button className='pill_icon2 ' />
                    </span>
                  </td>
                  <td>1</td>
                  <td>0.0%</td>
                  <td>0.0%</td>
                  <td>1</td>
                  <td>0.0%</td>
                  <td>0.0%</td>
                  <td>1</td>
                  <td>0.0%</td>
                  <td>0.0%</td>
                  <td>1</td>
                  <td>0.0%</td>
                  <td>0.0%</td>
                  <td>1</td>
                  <td>0.0%</td>
                  <td>0.0%</td>
                  <td>1</td>
                  <td>0.0%</td>
                  <td>0.0%</td>
                </tr>

                {Array.from({ length: 20 }, (_, i) => (
                  <tr>
                    <td>
                      <span className='add_text'>
                        겔포스현탁액
                        <button className='pill_icon2 ' />
                      </span>
                    </td>
                    <td>1</td>
                    <td>0.0%</td>
                    <td>0.0%</td>
                    <td>1</td>
                    <td>0.0%</td>
                    <td>0.0%</td>
                    <td>1</td>
                    <td>0.0%</td>
                    <td>0.0%</td>
                    <td>1</td>
                    <td>0.0%</td>
                    <td>0.0%</td>
                    <td>1</td>
                    <td>0.0%</td>
                    <td>0.0%</td>
                    <td>1</td>
                    <td>0.0%</td>
                    <td>0.0%</td>
                  </tr>
                ))}
              </tbody>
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

export default AdminTotalPublish3;
