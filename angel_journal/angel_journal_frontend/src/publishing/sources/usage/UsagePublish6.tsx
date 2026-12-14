import React, { useState } from 'react';
import PageLocalNavPublish from '../../common/components/navigation/PageLocalNavPublish';
import SelectBoxPublish from '../../common/components/selectbox/SelectBoxPublish';
import TotalBtnPublish from '../../common/components/button/TotalBtnPublish';
import SingleDatepicker from '../../../common/components/datepicker/SingleDatepicker';
import { Tooltip } from 'react-tooltip';

const UsagePublish6 = () => {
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
      {/* <div
        className='tooltip_wrap tail_top mw-auto'
        style={{ position: 'absolute', right: '5%', bottom: '47%' }}
      >
        <p className='t-center f-400'>3명</p>
      </div> */}
      <Tooltip
        id='my-tooltip'
        place='bottom'
        opacity={1}
        noArrow={true}
        offset={-20}
        className='tooltip_wrap2 tail_top mw-auto'
      >
        <p className='t-center f-400'>3명</p>
      </Tooltip>

      <div className='common_page_wrap2'>
        <PageLocalNavPublish menu1='이용현황' menu2='학생 건강상담 현황' />
        <section className='filter_wrap'>
          <div className='filter_contents line'>
            <span className='filter_text'>대상</span>
            <SelectBoxPublish className='filter_select w-120px mr-10px' />
            <SelectBoxPublish className='filter_select w-120px mr-10px' />
            <SelectBoxPublish className='filter_select w-120px mr-10px ' />
            <input
              type='text'
              className='my_input w-300px mr-10px'
              placeholder='이름을 입력해주세요.'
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
        <section className='page_contents_wrap flex_row_between g-25px'>
          <div>
            <h3 className='title mb-25px'>
              건강관리 및 상담카드
              <div className='result_count'>
                <span className='point'>10</span>건
              </div>
            </h3>
            <div className='my_table_wrap drug_table2 mb-25px'>
              <table className='my_table basic_table pd-0'>
                <colgroup>
                  <col style={{ width: '60px' }} />
                  <col style={{ width: '100px' }} />
                  <col style={{ width: '180px' }} />
                  <col style={{ width: '40%' }} />
                  <col style={{ width: '60%' }} />
                  <col style={{ width: '180px' }} />
                  <col style={{ width: '100px' }} />
                </colgroup>
                <thead>
                  <tr>
                    <th>No.</th>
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
                    <th>증상</th>
                    <th>처치</th>
                    <th
                      className={`sort sort_${sortStates.sort3}`}
                      onClick={() => toggleSort('sort3')}
                    >
                      <span>일시</span>
                    </th>
                    <th>수정</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className='pointer'>
                    <td>1</td>
                    <td>1-1</td>
                    <td>
                      <div className='flex_center'>
                        <span className='mark1' />
                        김동휘/남성
                      </div>
                    </td>
                    <td className='t-left'>빈혈의심</td>
                    <td className='t-left'>냉찜질, 보건지도, 탄력밴드</td>
                    <td>
                      <b>2025.05.07</b> 10:18
                    </td>
                    <td className='pd-0px'>
                      <TotalBtnPublish
                        btnText='수정 '
                        className='color3 mini_table_btn h-30px w-60px'
                      />
                    </td>
                  </tr>
                  <tr className='pointer active2'>
                    <td>2</td>
                    <td>1-1</td>
                    <td>
                      <div className='flex_center'>
                        <span className='mark1' />
                        김동휘/남성
                      </div>
                    </td>
                    <td className='t-left'>빈혈의심</td>
                    <td className='t-left'>냉찜질, 보건지도, 탄력밴드</td>
                    <td>
                      <b>2025.05.07</b> 10:18
                    </td>
                    <td className='pd-0px'>
                      <TotalBtnPublish
                        btnText='수정 '
                        className='color3 mini_table_btn h-30px w-60px'
                      />
                    </td>
                  </tr>
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((item) => (
                    <tr className='pointer'>
                      <td>{item + 2}</td>
                      <td>1-1</td>
                      <td>
                        <div className='flex_center'>
                          <span className='' />
                          김동휘/남성
                        </div>
                      </td>
                      <td className='t-left'>빈혈의심</td>
                      <td className='t-left'>냉찜질, 보건지도, 탄력밴드</td>
                      <td>
                        <b>2025.05.07</b> 10:18
                      </td>
                      <td className='pd-0px'>
                        <TotalBtnPublish
                          btnText='수정 '
                          className='color3 mini_table_btn h-30px w-60px'
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className='flex_end g-8px'>
              <TotalBtnPublish
                btnText='엑셀 다운로드'
                className='excel w-123px h-46px'
              />
              <TotalBtnPublish btnText='인쇄' className='line w-92px h-46px' />
            </div>
          </div>
          <div className='document_preview_sec'>
            <img
              alt='문서 미리보기'
              src={`${import.meta.env.VITE_URL_PATH}/assets/images/usage_preview-img2.jpg`}
              className=''
            />
          </div>
        </section>
      </div>
    </>
  );
};

export default UsagePublish6;
