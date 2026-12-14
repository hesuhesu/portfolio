import React from 'react';
import PageLocalNavPublish from '../../common/components/navigation/PageLocalNavPublish';
import TotalBtnPublish from '../../common/components/button/TotalBtnPublish';
import SingleDatepicker from '../../../common/components/datepicker/SingleDatepicker';
import SelectBoxPublish from '../../common/components/selectbox/SelectBoxPublish';
import { Tab, Tabs } from 'react-bootstrap';

const AdminTotalPublish1 = () => {
  return (
    <>
      <div className='common_page_wrap2'>
        <PageLocalNavPublish menu1='관리자페이지' menu2='접속자 집계(ID별)' />
        <section className='filter_wrap'>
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
            <span className='filter_text'>기준</span>
            <div className='radio_wrap'>
              <div className='radio_group'>
                <input type='radio' id='op3' name='options2' />
                <label htmlFor='op3'>실시간</label>
              </div>
              <div className='radio_group'>
                <input type='radio' id='op4' name='options2' />
                <label htmlFor='op4'>일별</label>
              </div>
              <div className='radio_group'>
                <input type='radio' id='op5' name='options2' />
                <label htmlFor='op5'>월별</label>
              </div>
              <div className='radio_group'>
                <input type='radio' id='op6' name='options2' />
                <label htmlFor='op6'>학년도별</label>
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
              btnText='검색'
              className='color2 w-70px filter_btn'
            />
          </div>
        </section>

        <section className='page_contents_wrap mb-20px'>
          <h3 className='title mb-25px'>접속자 집계(ID별)</h3>
          <div className='my_table_wrap total_table_wrap mb-20px'>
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
                  <th rowSpan={2}>기준(일자)</th>
                  <th colSpan={2}>지역</th>
                  <th colSpan={3}>인원수</th>
                </tr>
                <tr>
                  <th>시/도</th>
                  <th>구/군</th>
                  <th>남성</th>
                  <th>여성</th>
                  <th>계</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td rowSpan={9999}>실시간 접속중</td>
                  <td rowSpan={3}>강원</td>
                  <td>강릉시</td>
                  <td>2</td>
                  <td>-</td>
                  <td>2</td>
                </tr>
                <tr>
                  <td>고성군</td>
                  <td>1</td>
                  <td>1</td>
                  <td>2</td>
                </tr>
                <tr>
                  <td>고성군</td>
                  <td>1</td>
                  <td>1</td>
                  <td>2</td>
                </tr>
                <tr>
                  <td rowSpan={3}>강원특 별자치도</td>
                  <td>강릉시</td>
                  <td>2</td>
                  <td>-</td>
                  <td>2</td>
                </tr>
                <tr>
                  <td>동해시</td>
                  <td>1</td>
                  <td>1</td>
                  <td>2</td>
                </tr>
                <tr>
                  <td>원주시</td>
                  <td>1</td>
                  <td>1</td>
                  <td>2</td>
                </tr>

                <tr>
                  <td rowSpan={99}>경기</td>
                  <td>가평군</td>
                  <td>2</td>
                  <td>-</td>
                  <td>2</td>
                </tr>
                <tr>
                  <td>고양시 덕양구</td>
                  <td>1</td>
                  <td>1</td>
                  <td>2</td>
                </tr>

                {Array.from({ length: 16 }, (_, i) => (
                  <tr>
                    <td>고양시 일산동구</td>
                    <td>1</td>
                    <td>1</td>
                    <td>2</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr>
                  <th colSpan={3}>합계</th>
                  <th>32</th>
                  <th>32</th>
                  <th>32</th>
                </tr>
              </tfoot>
            </table>
          </div>
          <div className='flex_row'>
            <div className='guide_text_wrap'>
              <div className='guide_icon' />
              <p>안내문구</p>
            </div>
          </div>
        </section>

        <section className='page_contents_wrap mb-20px'>
          <h3 className='title mb-25px'>접속자 현황</h3>
          <div className='my_table_wrap admin_table_wrap'>
            <table className='my_table basic_table pd-0 total_table'>
              <colgroup></colgroup>
              <thead>
                <tr>
                  <th>금일 접속자</th>
                  <th>전일 접속자</th>
                  <th>현재월 접속자</th>
                  <th>올해 접속자</th>
                  <th>계</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>1,344 (총 등록인원 500,000 명)</td>
                  <td>1,656</td>
                  <td>48,290</td>
                  <td>320,691</td>
                  <td>2,302,722</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className='tab_contents_wrap'>
          <Tabs defaultActiveKey='tab1' className='my_main_tabs'>
            <Tab eventKey='tab1' title='실시간 접속자 명단'>
              <h3 className='title mb-25px'>
                실시간 접속자 명단(로그인 후 30분 내)
              </h3>
              <div className='my_table_wrap admin_table_wrap'>
                <table className='my_table basic_table pd-0 total_table'>
                  <colgroup>
                    <col />
                    <col />
                    <col />
                    <col style={{ width: '200px' }} />
                    <col />
                    <col />
                  </colgroup>
                  <thead>
                    <tr>
                      <th>금일 접속자</th>
                      <th>지역</th>
                      <th>학교명</th>
                      <th>이름</th>
                      <th>현재페이지</th>
                      <th>접속 브라우저</th>
                    </tr>
                  </thead>
                  <tbody>
                    {Array.from({ length: 16 }, (_, i) => (
                      <tr>
                        <td>192.168.0.1</td>
                        <td>서울 금천구</td>
                        <td>천사 고등학교</td>
                        <td>이현주</td>
                        <td>메인페이지</td>
                        <td>Chrome</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Tab>
            <Tab eventKey='tab2' title='일일 접속 집계'>
              <h3 className='title mb-25px'>일일 접속 집계</h3>
              <div className='my_table_wrap admin_table_wrap'>
                <table className='my_table basic_table pd-0 total_table'>
                  <colgroup></colgroup>
                  <thead>
                    <tr>
                      {Array.from({ length: 9 }, (_, i) => (
                        <>
                          <th style={{ width: '120px' }}>날짜</th>
                          <th>접속자수</th>
                        </>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {Array.from({ length: 16 }, (_, i) => (
                      <tr className='td_bg'>
                        <td>2024.06.19</td>
                        <td>300</td>
                        <td>2024.06.19</td>
                        <td>300</td>
                        <td>2024.06.19</td>
                        <td>300</td>
                        <td>2024.06.19</td>
                        <td>300</td>
                        <td>2024.06.19</td>
                        <td>300</td>
                        <td>2024.06.19</td>
                        <td>300</td>
                        <td>2024.06.19</td>
                        <td>300</td>
                        <td>2024.06.19</td>
                        <td>300</td>
                        <td>2024.06.19</td>
                        <td>300</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Tab>
          </Tabs>
        </section>
      </div>
    </>
  );
};

export default AdminTotalPublish1;
