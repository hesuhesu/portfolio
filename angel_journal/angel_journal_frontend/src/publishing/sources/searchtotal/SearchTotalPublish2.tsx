import React, { useState } from 'react';
import PageLocalNavPublish from '../../common/components/navigation/PageLocalNavPublish';
import SelectBoxPublish from '../../common/components/selectbox/SelectBoxPublish';
import TotalBtnPublish from '../../common/components/button/TotalBtnPublish';
import { Tab, Tabs } from 'react-bootstrap';
import { Tooltip } from 'react-tooltip';
import SingleDatepicker from '../../../common/components/datepicker/SingleDatepicker';

const SearchTotalPublish2 = () => {
  const [activeTab, setActiveTab] = useState('tab1');

  const getMenu2Text = () => {
    switch (activeTab) {
      case 'tab1':
        return '전체계통집계';
      case 'tab2':
        return '학년도, 반, 월 집계';
      default:
        return '전체계통집계';
    }
  };

  return (
    <>
      {/* 검색/집계 - 전체계통집계(수기 입력), 학년,반,월별 집계(반) */}
      <div className='common_page_wrap2'>
        <PageLocalNavPublish menu1='검색/집계' menu2={getMenu2Text()} />

        <section className='tab_contents_wrap mb-15px'>
          <Tabs
            defaultActiveKey='tab1'
            className='my_main_tabs'
            activeKey={activeTab}
            onSelect={(key) => setActiveTab(key || 'tab1')}
          >
            <Tab eventKey='tab1' title='전체계통집계'>
              <section className='flex_row_center_wrap g-15px pt-5px'>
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
                  <span className='filter_text'>교직원</span>
                  <div className='radio_wrap'>
                    <div className='radio_group'>
                      <input type='radio' id='op3' name='options2' />
                      <label htmlFor='op3'>포함</label>
                    </div>
                    <div className='radio_group'>
                      <input type='radio' id='op4' name='options2' />
                      <label htmlFor='op4'>미포함</label>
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
            </Tab>
            <Tab eventKey='tab2' title='학년도, 반, 월 집계'>
              <section className='flex_row_center_wrap g-15px pt-5px'>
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
                  <span className='filter_text'>기준</span>
                  <div className='radio_wrap'>
                    <div className='radio_group'>
                      <input type='radio' id='op3' name='options2' />
                      <label htmlFor='op3'>학년도별</label>
                    </div>
                    <div className='radio_group'>
                      <input type='radio' id='op4' name='options2' checked />
                      <label htmlFor='op4'>반별</label>
                    </div>
                    <div className='radio_group'>
                      <input type='radio' id='op5' name='options2' />
                      <label htmlFor='op5'>월별</label>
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
            </Tab>
          </Tabs>
        </section>

        <section className='page_contents_wrap pt-15px'>
          {activeTab === 'tab1' && (
            <>
              <div className='flex_row_between_center mb-15px'>
                <h3 className='title'>전체계통집계 목록</h3>
                <div>
                  <div className='filter_contents'>
                    <span className='filter_text'>계통</span>
                    <SelectBoxPublish className='filter_select w-150px mr-10px h-39px' />
                    <SelectBoxPublish className='filter_select w-150px h-39px' />
                    <TotalBtnPublish
                      btnText='그래프 보기'
                      className='color1 color1_2 w-109px filter_btn h-39px'
                    />
                  </div>
                </div>
              </div>
              <div className='my_table_wrap total_table_wrap mb-25px'>
                <table className='my_table basic_table pd-0 total_table f-bold'>
                  <colgroup>
                    <col style={{ width: '120px' }} />
                    <col style={{ width: '80px' }} />
                  </colgroup>
                  <thead>
                    <tr>
                      <th>학년</th>
                      <th>월별</th>
                      <th>성별</th>
                      <th>외상</th>
                      <th>두통</th>
                      <th>호흡기</th>
                      <th>소화기</th>
                      <th>피부과</th>
                      <th>안과</th>
                      <th>근골격계</th>
                      <th>이비인후</th>
                      <th>비뇨생식</th>
                      <th>구강치아</th>
                      <th>순환기</th>
                      <th>신경계</th>
                      <th>감염병</th>
                      <th>내분비</th>
                      <th>정신건강</th>
                      <th>기타</th>
                      <th>계</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td rowSpan={90}>2024</td>
                      <td rowSpan={3}>3월</td>
                      <td>남성</td>
                      {Array.from({ length: 15 }, (_, i) => (
                        <td>
                          <input
                            type='text'
                            className='total_table_input'
                            value={0}
                          />
                        </td>
                      ))}
                      <td className='highlight'>
                        <input
                          type='text'
                          className='total_table_input'
                          value={7}
                        />
                      </td>
                      <td>22</td>
                    </tr>
                    <tr>
                      <td>여성</td>
                      <td className='highlight'>
                        <input
                          type='text'
                          className='total_table_input'
                          // value={0}
                        />
                      </td>
                      {Array.from({ length: 15 }, (_, i) => (
                        <td>
                          <input
                            type='text'
                            className='total_table_input'
                            value={0}
                          />
                        </td>
                      ))}

                      <td>22</td>
                    </tr>
                    <tr>
                      <td>계</td>
                      {Array.from({ length: 16 }, (_, i) => (
                        <td>2</td>
                      ))}
                      <td>44</td>
                    </tr>

                    {Array.from({ length: 10 }, (_, i) => (
                      <>
                        <tr>
                          <td rowSpan={3}>{i + 3}월</td>
                          <td>남성</td>
                          {Array.from({ length: 16 }, (_, i) => (
                            <td>
                              <input
                                type='text'
                                className='total_table_input'
                                value={0}
                              />
                            </td>
                          ))}
                          <td>22</td>
                        </tr>
                        <tr>
                          <td>여성</td>
                          {Array.from({ length: 16 }, (_, i) => (
                            <td>
                              <input
                                type='text'
                                className='total_table_input'
                                value={0}
                              />
                            </td>
                          ))}
                          <td>22</td>
                        </tr>
                        <tr>
                          <td>계</td>
                          {Array.from({ length: 16 }, (_, i) => (
                            <td>2</td>
                          ))}
                          <td>44</td>
                        </tr>
                      </>
                    ))}
                  </tbody>
                  <tfoot className='total_tfoot2'>
                    <tr>
                      <th rowSpan={3} colSpan={2}>
                        2024
                      </th>
                      <th>남성 계</th>
                      <th>12</th>
                      <th>6</th>
                      {Array.from({ length: 14 }, (_, i) => (
                        <th>3</th>
                      ))}
                      <th>66</th>
                    </tr>
                    <tr>
                      <th>여성 계</th>
                      <th>12</th>
                      <th>6</th>
                      {Array.from({ length: 14 }, (_, i) => (
                        <th>3</th>
                      ))}
                      <th>66</th>
                    </tr>
                    <tr>
                      <th>총 계</th>
                      <th>24</th>
                      <th>12</th>
                      {Array.from({ length: 14 }, (_, i) => (
                        <th>6</th>
                      ))}
                      <th>132</th>
                    </tr>
                  </tfoot>
                </table>
              </div>
              <div className='flex_row_between'>
                <TotalBtnPublish
                  btnText='전체 지우기'
                  className='line w-120px h-46px'
                />

                <div className='flex_row g-8px'>
                  <TotalBtnPublish
                    btnText='집계관리 돌아가기'
                    className='line w-151px h-46px'
                  />
                  <TotalBtnPublish
                    btnText='저장'
                    className='color1 color1_2 w-95px h-46px'
                  />
                </div>
              </div>
            </>
          )}

          {activeTab === 'tab2' && (
            <>
              <div className='flex_row_between_center mb-15px'>
                <h3 className='title'>반 집계 목록</h3>
                <div>
                  <div className='filter_contents'>
                    <span className='filter_text'>계통</span>
                    <SelectBoxPublish className='filter_select w-150px mr-10px h-39px' />
                    <SelectBoxPublish className='filter_select w-150px h-39px' />
                    <TotalBtnPublish
                      btnText='그래프 보기'
                      className='color1 color1_2 w-109px filter_btn h-39px'
                    />
                  </div>
                </div>
              </div>
              <div className='my_table_wrap total_table_wrap mb-25px'>
                <table className='my_table basic_table pd-0 total_table'>
                  <colgroup>
                    <col style={{ width: '127px' }} />
                  </colgroup>
                  <thead>
                    <tr>
                      <th>학년-반</th>
                      <th>외상</th>
                      <th>두통</th>
                      <th>호흡기</th>
                      <th>소화기</th>
                      <th>피부과</th>
                      <th>안과</th>
                      <th>근골격계</th>
                      <th>이비인후</th>
                      <th>비뇨생식</th>
                      <th>구강치아</th>
                      <th>순환기</th>
                      <th>신경계</th>
                      <th>감염병</th>
                      <th>내분비</th>
                      <th>정신건강</th>
                      <th>기타</th>
                      <th>계</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>정보 2-1</td>
                      <td>4</td>
                      <td>2</td>
                      {Array.from({ length: 13 }, (_, i) => (
                        <td>-</td>
                      ))}
                      <th>6</th>
                    </tr>

                    <tr>
                      <th>정보 2학년 합계</th>
                      <th>4</th>
                      <th>2</th>
                      {Array.from({ length: 13 }, (_, i) => (
                        <th>-</th>
                      ))}
                      <th>6</th>
                    </tr>

                    {Array.from({ length: 2 }, (_, i) => (
                      <tr>
                        <td>보통 1-{i + 1}</td>
                        <td>4</td>
                        <td>2</td>
                        {Array.from({ length: 13 }, (_, i) => (
                          <td>-</td>
                        ))}
                        <th>6</th>
                      </tr>
                    ))}
                    <tr>
                      <th>보통 1학년 합계</th>
                      <th>8</th>
                      <th>4</th>
                      {Array.from({ length: 14 }, (_, i) => (
                        <th>-</th>
                      ))}
                      <th>6</th>
                    </tr>

                    {Array.from({ length: 9 }, (_, i) => (
                      <tr>
                        <td>2-바이오식물과-{i + 1}</td>
                        <td>4</td>
                        <td>2</td>
                        {Array.from({ length: 14 }, (_, i) => (
                          <td>-</td>
                        ))}
                        <th>10</th>
                      </tr>
                    ))}
                    <tr>
                      <th>2학년 합계</th>
                      <th>20</th>
                      <th>10</th>
                      {Array.from({ length: 14 }, (_, i) => (
                        <th>-</th>
                      ))}
                      <th>6</th>
                    </tr>
                  </tbody>
                  <tfoot>
                    <tr>
                      <th>전체 합계</th>
                      <th>32</th>
                      <th>16</th>
                      {Array.from({ length: 14 }, (_, i) => (
                        <th>-</th>
                      ))}
                      <th>48</th>
                    </tr>
                  </tfoot>
                </table>
              </div>
              <div className='flex_end g-8px'>
                <TotalBtnPublish
                  btnText='엑셀 다운로드'
                  className='excel w-123px h-46px'
                />
                <TotalBtnPublish
                  btnText='인쇄'
                  className='line w-92px h-46px'
                />
              </div>
            </>
          )}
        </section>
      </div>
    </>
  );
};

export default SearchTotalPublish2;
