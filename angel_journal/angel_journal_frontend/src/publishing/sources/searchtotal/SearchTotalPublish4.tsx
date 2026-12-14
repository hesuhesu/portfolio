import React, { useState } from 'react';
import PageLocalNavPublish from '../../common/components/navigation/PageLocalNavPublish';
import SelectBoxPublish from '../../common/components/selectbox/SelectBoxPublish';
import TotalBtnPublish from '../../common/components/button/TotalBtnPublish';
import { Tab, Tabs } from 'react-bootstrap';
import { Tooltip } from 'react-tooltip';
import SingleDatepicker from '../../../common/components/datepicker/SingleDatepicker';

const SearchTotalPublish4 = () => {
  const [activeTab, setActiveTab] = useState('tab1');

  return (
    <>
      {/* 검색/집계 - 병원 이송 및 건강상담 집계(하단의 테이블은 학년도, 반, 월 집계의 각 테이블과 동일하여 학년, 반별 외 생략)
      병원 이송(학년도별), 건강상담(반별) */}
      <Tooltip
        id='my-tooltip'
        place='bottom'
        opacity={1}
        noArrow={true}
        offset={-5}
        className='tooltip_wrap2 tail_top mw-auto'
      >
        <p className='t-center f-400'>2</p>
      </Tooltip>

      <div className='common_page_wrap2'>
        <PageLocalNavPublish
          menu1='검색/집계'
          menu2='병원 이송 및 건강상담 집계'
        />

        <section className='tab_contents_wrap mb-15px'>
          <Tabs
            defaultActiveKey='tab1'
            className='my_main_tabs'
            activeKey={activeTab}
            onSelect={(key) => setActiveTab(key || 'tab1')}
          >
            <Tab eventKey='tab1' title='병원 이송 집계'>
              <section className='flex_row_center_wrap g-15px pt-5px'>
                <div className='filter_contents line'>
                  <span className='filter_text'>대상</span>
                  <SelectBoxPublish className='filter_select w-150px' />
                </div>
                <div className='filter_contents line'>
                  <span className='filter_text mr-20px'>성별</span>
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
                  <span className='filter_text mr-20px'>기준</span>
                  <div className='radio_wrap'>
                    <div className='radio_group'>
                      <input type='radio' id='op3' name='options2' checked />
                      <label htmlFor='op3'>학년도별</label>
                    </div>
                    <div className='radio_group'>
                      <input type='radio' id='op4' name='options2' />
                      <label htmlFor='op4'>반별</label>
                    </div>
                    <div className='radio_group'>
                      <input type='radio' id='op5' name='options2' />
                      <label htmlFor='op5'>월별</label>
                    </div>
                  </div>
                </div>
                <div className='filter_contents'>
                  <span className='filter_text mr-20px'>기간</span>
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
                    btnText='검색'
                    className='color2 w-70px filter_btn'
                  />
                </div>
              </section>
            </Tab>
            <Tab eventKey='tab2' title='건강상담 집계'>
              <section className='flex_row_center_wrap g-15px pt-5px'>
                <div className='filter_contents line'>
                  <span className='filter_text'>대상</span>
                  <SelectBoxPublish className='filter_select w-150px' />
                </div>
                <div className='filter_contents line'>
                  <span className='filter_text mr-20px'>성별</span>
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
                  <span className='filter_text mr-20px'>기준</span>
                  <div className='radio_wrap'>
                    <div className='radio_group'>
                      <input type='radio' id='op3' name='options3' />
                      <label htmlFor='op3'>학년도별</label>
                    </div>
                    <div className='radio_group'>
                      <input type='radio' id='op4' name='options3' />
                      <label htmlFor='op4'>반별</label>
                    </div>
                    <div className='radio_group'>
                      <input type='radio' id='op5' name='options3' checked />
                      <label htmlFor='op5'>월별</label>
                    </div>
                  </div>
                </div>
                <div className='filter_contents'>
                  <span className='filter_text mr-20px'>기간</span>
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
                <h3 className='title'>병원 이송 집계 목록</h3>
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
                      <th>학년</th>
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
                    {Array.from({ length: 14 }, (_, i) => (
                      <tr>
                        <td>초 1학년</td>
                        <td>4</td>
                        <td>2</td>
                        {Array.from({ length: 14 }, (_, i) => (
                          <td>-</td>
                        ))}
                        <th>10</th>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot className='total_tfoot2'>
                    <tr>
                      <th>학년 합계</th>
                      <th>44</th>
                      <th>22</th>
                      {Array.from({ length: 14 }, (_, i) => (
                        <th>22</th>
                      ))}
                      <th>220</th>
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

          {activeTab === 'tab2' && (
            <>
              <div className='flex_row_between_center mb-15px'>
                <h3 className='title'>건강상담 집계 목록</h3>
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
                      <th>월</th>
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
                    {Array.from({ length: 12 }, (_, i) => (
                      <tr>
                        <td>{i + 1}월</td>
                        <td>4</td>
                        <td>2</td>
                        {Array.from({ length: 14 }, (_, i) => (
                          <td>-</td>
                        ))}
                        <th>10</th>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot className='total_tfoot2'>
                    <tr>
                      <th>월 합계</th>
                      <th>44</th>
                      <th>22</th>
                      {Array.from({ length: 14 }, (_, i) => (
                        <th>22</th>
                      ))}
                      <th>220</th>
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

export default SearchTotalPublish4;
