import React, { useState } from 'react';
import PageLocalNavPublish from '../../common/components/navigation/PageLocalNavPublish';
import { Tab, Tabs } from 'react-bootstrap';
import TotalBtnPublish from '../../common/components/button/TotalBtnPublish';
import SelectBoxPublish from '../../common/components/selectbox/SelectBoxPublish';
import SingleDatepicker from '../../../common/components/datepicker/SingleDatepicker';

const UsagePublish1 = () => {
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
      <div className='common_page_wrap2'>
        <PageLocalNavPublish menu1='이용현황' menu2='다빈도 이용학생 현황' />
        <section className='filter_wrap'>
          <div className='filter_contents line'>
            <span className='filter_text'>대상</span>
            <SelectBoxPublish className='filter_select w-120px mr-10px' />
            <SelectBoxPublish className='filter_select w-120px mr-10px' />
            <SelectBoxPublish className='filter_select w-120px mr-10px ' />
            <input
              type='text'
              className='my_input w-260px'
              placeholder='이름을 입력해주세요.'
            />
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

        <div className='flex_row_between g-20px'>
          <section className='page_contents_wrap left_sec mw-640px'>
            <h3 className='title mb-20px'>
              다빈도 이용학생 목록
              <div className='result_count'>
                <span className='point'>10</span>건
              </div>
              <span className='title_subtext'>
                행 선택 시 보건이용 기록을 상세히 볼 수 있습니다.
              </span>
            </h3>
            <div className='my_table_wrap setting_table mb-25px'>
              <table className='my_table basic_table pd-0'>
                <colgroup>
                  <col style={{ width: '60px' }} />
                  <col style={{ width: '100px' }} />
                  <col style={{ width: '160px' }} />
                  <col />
                  <col style={{ width: '80px' }} />
                </colgroup>
                <thead>
                  <tr>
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
                    <th
                      className={`sort sort_${sortStates.sort3}`}
                      onClick={() => toggleSort('sort3')}
                    >
                      <span>이용횟수</span>
                    </th>
                  </tr>
                </thead>
                {/* <tbody>
                  {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((item) => (
                    <tr className='pointer'>
                      <td>{item + 1}</td>
                      <td>2465788</td>
                      <td>1-1</td>
                      <td>
                        <div className='flex_center'>
                          <span className='mark1' />
                          김동휘/남성
                        </div>
                      </td>
                      <td>1</td>
                    </tr>
                  ))}
                </tbody> */}
              </table>
              <div className='no_data_wrap h-450px'>
                <img
                  alt='icon'
                  src={`${import.meta.env.VITE_URL_PATH}/assets/icons/no-data-icon.svg`}
                  className='no_data_icon'
                />
                <p>다빈도 이용학생 목록이 없습니다.</p>
              </div>
            </div>
            <div className='flex_end g-8px'>
              <TotalBtnPublish
                btnText='엑셀 다운로드'
                className='excel w-123px h-46px'
              />
              <TotalBtnPublish btnText='인쇄' className='line w-92px h-46px' />
            </div>
          </section>
          <section className='page_contents_wrap right_sec pt-16px'>
            <h3 className='title mb-15px'>
              [1-1] 김동휘 보건이용기록
              <div className='result_count'>
                <span className='point'>10</span>건
              </div>
              <TotalBtnPublish
                btnText='건강상태'
                className='line w-115px h-38px detail_icon me-10px'
              />
            </h3>

            <div className='my_table_wrap setting_table mb-25px'>
              <table className='my_table basic_table pd-0'>
                <colgroup>
                  <col style={{ width: '70px' }} />
                  <col style={{ width: '40%' }} />
                  <col style={{ width: '60%' }} />
                  <col style={{ width: '200px' }} />
                </colgroup>
                <thead>
                  <tr>
                    <th>No.</th>
                    <th>증상</th>
                    <th>처치</th>
                    <th
                      className={`sort sort_${sortStates.sort4}`}
                      onClick={() => toggleSort('sort4')}
                    >
                      <span>일시</span>
                    </th>
                  </tr>
                </thead>
                {/* <tbody>
                  {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13].map(
                    (item) => (
                      <tr>
                        <td>{item + 1}</td>
                        <td className='t-left'>빈혈의심</td>
                        <td className='t-left'>냉찜질, 보건지도, 탄력밴드</td>
                        <td>
                          <b>2024.05.10</b> 10:18
                        </td>
                      </tr>
                    ),
                  )}
                </tbody> */}
              </table>
              <div className='no_data_wrap h-450px'>
                <img
                  alt='icon'
                  src={`${import.meta.env.VITE_URL_PATH}/assets/icons/no-data-icon.svg`}
                  className='no_data_icon'
                />
                <p>
                  다빈도 이용학생을 클릭하시면
                  <br />
                  상세내용을 확인하실 수 있습니다.
                </p>
              </div>
            </div>
            <div className='flex_end g-8px'>
              <TotalBtnPublish
                btnText='엑셀 다운로드'
                className='excel w-123px h-46px'
              />
              <TotalBtnPublish btnText='인쇄' className='line w-92px h-46px' />
            </div>
          </section>
        </div>
      </div>
    </>
  );
};

export default UsagePublish1;
