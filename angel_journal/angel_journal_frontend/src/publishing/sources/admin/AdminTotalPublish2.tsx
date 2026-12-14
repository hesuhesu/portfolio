import React from 'react';
import PageLocalNavPublish from '../../common/components/navigation/PageLocalNavPublish';
import TotalBtnPublish from '../../common/components/button/TotalBtnPublish';
import SingleDatepicker from '../../../common/components/datepicker/SingleDatepicker';
import SelectBoxPublish from '../../common/components/selectbox/SelectBoxPublish';

const AdminTotalPublish2 = () => {
  return (
    <>
      <div className='common_page_wrap2'>
        <PageLocalNavPublish
          menu1='관리자페이지'
          menu2='기간별 병명 누적 집계'
        />
        <section className='filter_wrap'>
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
          <h3 className='title mb-25px'>기간별 병명 누적 통계 - 학교급</h3>
          <div className='my_table_wrap total_table_wrap2 th-50'>
            <table className='my_table basic_table pd-0 total_table'>
              <colgroup>
                <col style={{ width: '180px' }} />
                <col style={{ width: '100px' }} />
                {Array.from({ length: 32 }, (_, i) => (
                  <col style={{ width: '191px' }} />
                ))}
              </colgroup>
              <thead>
                <tr>
                  <th rowSpan={3}>
                    방문급
                    <br />
                    (방문자수)
                  </th>
                  <th rowSpan={2}>횟수합계</th>
                  <th colSpan={2} className='pointer'>
                    외상
                  </th>
                  <th colSpan={2} className='pointer'>
                    두통
                  </th>
                  <th colSpan={2} className='pointer'>
                    호흡기
                  </th>
                  <th colSpan={2} className='pointer'>
                    소화기
                  </th>
                  <th colSpan={2} className='pointer'>
                    피부과
                  </th>
                  <th colSpan={2} className='pointer'>
                    안과
                  </th>
                  <th colSpan={2} className='pointer'>
                    근골격계
                  </th>
                  <th colSpan={2} className='pointer'>
                    이비인후
                  </th>
                  <th colSpan={2} className='pointer'>
                    비뇨생식
                  </th>
                  <th colSpan={2} className='pointer'>
                    구강치아
                  </th>
                  <th colSpan={2} className='pointer'>
                    순환기
                  </th>
                  <th colSpan={2} className='pointer'>
                    신경계
                  </th>
                  <th colSpan={2} className='pointer'>
                    감염병
                  </th>
                  <th colSpan={2} className='pointer'>
                    내분비
                  </th>
                  <th colSpan={2} className='pointer'>
                    정신건강
                  </th>
                  <th colSpan={2} className='pointer'>
                    기타
                  </th>
                </tr>
                <tr>
                  {Array.from({ length: 16 }, (_, i) => (
                    <>
                      <th>횟수</th>
                      <th>증상별 비율</th>
                    </>
                  ))}
                </tr>
                <tr>
                  <th>-</th>
                  {Array.from({ length: 16 }, (_, i) => (
                    <>
                      <th>-</th>
                      <th>0.0%</th>
                    </>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    유치원
                    <br />
                    (0명)
                  </td>
                  <td>-</td>
                  {Array.from({ length: 16 }, (_, i) => (
                    <>
                      <td>-</td>
                      <td className='pointer'>0.0%</td>
                    </>
                  ))}
                </tr>
                <tr>
                  <td>
                    초등학교
                    <br />
                    (0명)
                  </td>
                  <td>-</td>
                  {Array.from({ length: 16 }, (_, i) => (
                    <>
                      <td>-</td>
                      <td className='pointer'>0.0%</td>
                    </>
                  ))}
                </tr>
                <tr>
                  <td>
                    중학교
                    <br />
                    (0명)
                  </td>
                  <td>-</td>
                  {Array.from({ length: 16 }, (_, i) => (
                    <>
                      <td>-</td>
                      <td className='pointer'>0.0%</td>
                    </>
                  ))}
                </tr>
                <tr>
                  <td>
                    고등학교
                    <br />
                    (0명)
                  </td>
                  <td>-</td>
                  {Array.from({ length: 16 }, (_, i) => (
                    <>
                      <td>-</td>
                      <td className='pointer'>0.0%</td>
                    </>
                  ))}
                </tr>
                <tr>
                  <td>
                    특수반
                    <br />
                    (0명)
                  </td>
                  <td>-</td>
                  {Array.from({ length: 16 }, (_, i) => (
                    <>
                      <td>-</td>
                      <td className='pointer'>0.0%</td>
                    </>
                  ))}
                </tr>
                <tr>
                  <td>
                    교직원
                    <br />
                    (0명)
                  </td>
                  <td>-</td>
                  {Array.from({ length: 16 }, (_, i) => (
                    <>
                      <td>-</td>
                      <td className='pointer'>0.0%</td>
                    </>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
          <hr className='line2' />
          <h3 className='title mb-25px'>기간별 병명 누적 집계 - 지역</h3>
          <div className='my_table_wrap total_table_wrap th-50 mb-25px'>
            <table className='my_table basic_table pd-0 total_table'>
              <colgroup>
                <col style={{ width: '180px' }} />
                <col style={{ width: '100px' }} />
                {Array.from({ length: 48 }, (_, i) => (
                  <col style={{ width: '127px' }} />
                ))}
              </colgroup>
              <thead>
                <tr>
                  <th rowSpan={3}>
                    지역
                    <br />
                    (방문자수)
                  </th>
                  <th rowSpan={2}>횟수합계</th>
                  <th colSpan={3}>외상</th>
                  <th colSpan={3}>두통</th>
                  <th colSpan={3}>호흡기</th>
                  <th colSpan={3}>소화기</th>
                  <th colSpan={3}>피부과</th>
                  <th colSpan={3}>안과</th>
                  <th colSpan={3}>근골격계</th>
                  <th colSpan={3}>이비인후</th>
                  <th colSpan={3}>비뇨생식</th>
                  <th colSpan={3}>구강치아</th>
                  <th colSpan={3}>순환기</th>
                  <th colSpan={3}>신경계</th>
                  <th colSpan={3}>감염병</th>
                  <th colSpan={3}>내분비</th>
                  <th colSpan={3}>정신건강</th>
                  <th colSpan={3}>기타</th>
                </tr>
                <tr>
                  {Array.from({ length: 16 }, (_, i) => (
                    <>
                      <th>횟수</th>
                      <th>증상별 비율</th>
                      <th>지역별 비율</th>
                    </>
                  ))}
                </tr>
                <tr>
                  <th>-</th>
                  {Array.from({ length: 16 }, (_, i) => (
                    <>
                      <th>-</th>
                      <th>0.0%</th>
                      <th>0.0%</th>
                    </>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    서울
                    <br />
                    (0명)
                  </td>
                  <td>-</td>
                  {Array.from({ length: 16 }, (_, i) => (
                    <>
                      <td>-</td>
                      <td>0.0%</td>
                      <td className='pointer'>0.0%</td>
                    </>
                  ))}
                </tr>
                <tr>
                  <td>
                    경기
                    <br />
                    (0명)
                  </td>
                  <td>-</td>
                  {Array.from({ length: 16 }, (_, i) => (
                    <>
                      <td>-</td>
                      <td>0.0%</td>
                      <td className='pointer'>0.0%</td>
                    </>
                  ))}
                </tr>
                <tr>
                  <td>
                    인천
                    <br />
                    (0명)
                  </td>
                  <td>-</td>
                  {Array.from({ length: 16 }, (_, i) => (
                    <>
                      <td>-</td>
                      <td>0.0%</td>
                      <td className='pointer'>0.0%</td>
                    </>
                  ))}
                </tr>
                <tr>
                  <td>
                    대구
                    <br />
                    (0명)
                  </td>
                  <td>-</td>
                  {Array.from({ length: 16 }, (_, i) => (
                    <>
                      <td>-</td>
                      <td>0.0%</td>
                      <td className='pointer'>0.0%</td>
                    </>
                  ))}
                </tr>
                <tr>
                  <td>
                    부산
                    <br />
                    (0명)
                  </td>
                  <td>-</td>
                  {Array.from({ length: 16 }, (_, i) => (
                    <>
                      <td>-</td>
                      <td>0.0%</td>
                      <td className='pointer'>0.0%</td>
                    </>
                  ))}
                </tr>
                <tr>
                  <td>
                    강원
                    <br />
                    (0명)
                  </td>
                  <td>-</td>
                  {Array.from({ length: 16 }, (_, i) => (
                    <>
                      <td>-</td>
                      <td>0.0%</td>
                      <td className='pointer'>0.0%</td>
                    </>
                  ))}
                </tr>
                <tr>
                  <td>
                    강원특별자치도
                    <br />
                    (0명)
                  </td>
                  <td>-</td>
                  {Array.from({ length: 16 }, (_, i) => (
                    <>
                      <td>-</td>
                      <td>0.0%</td>
                      <td className='pointer'>0.0%</td>
                    </>
                  ))}
                </tr>
                <tr>
                  <td>
                    울산
                    <br />
                    (0명)
                  </td>
                  <td>-</td>
                  {Array.from({ length: 16 }, (_, i) => (
                    <>
                      <td>-</td>
                      <td>0.0%</td>
                      <td className='pointer'>0.0%</td>
                    </>
                  ))}
                </tr>
                <tr>
                  <td>
                    울산
                    <br />
                    (0명)
                  </td>
                  <td>-</td>
                  {Array.from({ length: 16 }, (_, i) => (
                    <>
                      <td>-</td>
                      <td>0.0%</td>
                      <td className='pointer'>0.0%</td>
                    </>
                  ))}
                </tr>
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

export default AdminTotalPublish2;
