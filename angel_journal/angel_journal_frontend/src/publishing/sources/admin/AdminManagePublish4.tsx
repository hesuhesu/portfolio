import React, { useState } from 'react';
import PageLocalNavPublish from '../../common/components/navigation/PageLocalNavPublish';
import SingleDatepicker from '../../../common/components/datepicker/SingleDatepicker';
import TotalBtnPublish from '../../common/components/button/TotalBtnPublish';
import { ToggleButton, ToggleButtonGroup } from 'react-bootstrap';

const AdminManagePublish4 = () => {
  const [radioValue, setRadioValue] = useState<string>('');
  const handleRadioChange = (val: string) => {
    setRadioValue(val);
  };

  return (
    <>
      <div className='common_page_wrap2'>
        <PageLocalNavPublish
          menu1='관리자페이지'
          menu2='의약품 등록 요청 관리'
        />
        <section className='filter_wrap'>
          <div className='filter_contents line'>
            <span className='filter_text'>요청일자</span>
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
              className='line w-70px h-44px filter_btn me-8px'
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
          </div>
          <div className='filter_contents line'>
            <span className='filter_text'>검색</span>
            <input
              type='text'
              className='my_input w-300px'
              placeholder='검색어를 입력해주세요.'
            />
          </div>

          <div className='filter_contents'>
            <span className='filter_text'>진행사항</span>

            <div className='checkbox_group mr-15px'>
              <input type='checkbox' className='my_checkbox' id='op1' />
              <label htmlFor='op1' className='login_label'>
                접수
              </label>
            </div>
            <div className='checkbox_group mr-15px'>
              <input type='checkbox' className='my_checkbox' id='op2' />
              <label htmlFor='op2' className='login_label'>
                진행중
              </label>
            </div>
            <div className='checkbox_group mr-15px'>
              <input type='checkbox' className='my_checkbox' id='op3' />
              <label htmlFor='op3' className='login_label'>
                등록완료
              </label>
            </div>
            <div className='checkbox_group mr-10px'>
              <input type='checkbox' className='my_checkbox' id='op4' />
              <label htmlFor='op4' className='login_label'>
                반려
              </label>
            </div>
            <TotalBtnPublish
              btnText='검색'
              className='color2 w-70px filter_btn'
            />
          </div>
        </section>

        <section className='page_contents_wrap'>
          <h3 className='title mb-25px'>
            의약품등록 요청 목록
            <div className='result_count'>
              <span className='point'>10</span>건
            </div>
          </h3>
          <div className='my_table_wrap drug_table2'>
            <table className='my_table basic_table pd-0'>
              <colgroup>
                <col style={{ width: '6.08%' }} />
                <col style={{ width: '11.88%' }} />
                <col />
                <col style={{ width: '6.63%' }} />
                <col style={{ width: '12.71%' }} />
                <col style={{ width: '5.52%' }} />
                <col style={{ width: '6.63%' }} />
                <col style={{ width: '120px' }} />
                <col style={{ width: '100px' }} />
                <col style={{ width: '300px' }} />
              </colgroup>
              <thead>
                <tr>
                  <th>No.</th>
                  <th>제조사</th>
                  <th>약품명</th>
                  <th>포장단위</th>
                  <th>요청학교</th>
                  <th>요청자</th>
                  <th>요청일자</th>
                  <th>진행상황</th>
                  <th>상세보기</th>
                  <th>진행사항</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>1</td>
                  <td>힐링샘</td>
                  <td>한신은교산엑스과립</td>
                  <td>20ml</td>
                  <td>힐링중학교</td>
                  <td>김천사</td>
                  <td>2025.05.07</td>
                  <td>
                    <span className='flex_center g-3px'>
                      접수
                      {/* <button className='guide_icon2' /> */}
                    </span>
                  </td>
                  <td>
                    <TotalBtnPublish
                      btnText='링크복사'
                      className='color3 mini_table_btn h-30px w-85px'
                    />
                  </td>
                  <td>
                    <ToggleButtonGroup
                      type='radio'
                      name='options'
                      value={radioValue}
                      onChange={handleRadioChange}
                      className='my_table_btns_group'
                    >
                      <ToggleButton
                        id='tbg-radio-1'
                        value='1'
                        variant='outline-primary'
                      >
                        진행
                      </ToggleButton>
                      <ToggleButton
                        id='tbg-radio-2'
                        value='2'
                        variant='outline-primary'
                      >
                        승인
                      </ToggleButton>
                      <ToggleButton
                        id='tbg-radio-3'
                        value='3'
                        variant='outline-primary'
                      >
                        반려
                      </ToggleButton>
                    </ToggleButtonGroup>
                  </td>
                </tr>
                <tr>
                  <td>2</td>
                  <td>힐링샘</td>
                  <td>한신은교산엑스과립</td>
                  <td>20ml</td>
                  <td>힐링중학교</td>
                  <td>김천사</td>
                  <td>2025.05.07</td>
                  <td>
                    <span className='flex_center g-3px'>
                      반려
                      <button className='guide_icon2 ' />
                    </span>
                  </td>
                  <td>
                    <TotalBtnPublish
                      btnText='링크복사'
                      className='color3 mini_table_btn h-30px w-85px'
                    />
                  </td>
                  <td>
                    <ToggleButtonGroup
                      type='radio'
                      name='options'
                      value={radioValue}
                      onChange={handleRadioChange}
                      className='my_table_btns_group'
                    >
                      <ToggleButton
                        id='tbg-radio-1'
                        value='1'
                        variant='outline-primary'
                      >
                        진행
                      </ToggleButton>
                      <ToggleButton
                        id='tbg-radio-2'
                        value='2'
                        variant='outline-primary'
                      >
                        승인
                      </ToggleButton>
                      <ToggleButton
                        id='tbg-radio-3'
                        value='3'
                        variant='outline-primary'
                      >
                        반려
                      </ToggleButton>
                    </ToggleButtonGroup>
                  </td>
                </tr>
                {Array.from({ length: 10 }, (_, i) => (
                  <tr>
                    <td>{i + 3}</td>
                    <td>힐링샘</td>
                    <td>한신은교산엑스과립</td>
                    <td>20ml</td>
                    <td>힐링중학교</td>
                    <td>김천사</td>
                    <td>2025.05.07</td>
                    <td>
                      <span className='flex_center g-3px'>
                        진행중
                        {/* <button className='guide_icon2' /> */}
                      </span>
                    </td>
                    <td>
                      <TotalBtnPublish
                        btnText='링크복사'
                        className='color3 mini_table_btn h-30px w-85px'
                      />
                    </td>
                    <td>
                      <ToggleButtonGroup
                        type='radio'
                        name='options'
                        value={radioValue}
                        onChange={handleRadioChange}
                        className='my_table_btns_group'
                      >
                        <ToggleButton
                          id='tbg-radio-1'
                          value='1'
                          variant='outline-primary'
                        >
                          진행
                        </ToggleButton>
                        <ToggleButton
                          id='tbg-radio-2'
                          value='2'
                          variant='outline-primary'
                        >
                          승인
                        </ToggleButton>
                        <ToggleButton
                          id='tbg-radio-3'
                          value='3'
                          variant='outline-primary'
                        >
                          반려
                        </ToggleButton>
                      </ToggleButtonGroup>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </>
  );
};

export default AdminManagePublish4;
