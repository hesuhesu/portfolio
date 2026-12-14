import React, { useState } from 'react';
import PageLocalNavPublish from '../../common/components/navigation/PageLocalNavPublish';
import SelectBoxPublish from '../../common/components/selectbox/SelectBoxPublish';
import TotalBtnPublish from '../../common/components/button/TotalBtnPublish';
import SingleDatepicker from '../../../common/components/datepicker/SingleDatepicker';
import { Tooltip } from 'react-tooltip';

const AdminQnAListPublish = () => {
  return (
    <>
      <div className='common_page_wrap2'>
        <PageLocalNavPublish
          menu1='커뮤니티'
          menu2='Q&A'
          showMenu3
          menu3='목록'
        />
        <section className='filter_wrap'>
          <div className='filter_contents line'>
            <span className='filter_text'>설정</span>
            <SelectBoxPublish className='filter_select w-150px ' />
          </div>
          <div className='filter_contents'>
            <span className='filter_text'>검색어</span>
            <input
              type='text'
              className='my_input w-300px'
              placeholder='검색어를 입력하세요.'
            />
            <TotalBtnPublish
              btnText='검색'
              className='color2 w-70px filter_btn'
            />
          </div>
        </section>
        <section className='page_contents_wrap'>
          <h3 className='title mb-25px'>
            Q&A 목록
            <div className='result_count'>
              <span className='point'>10</span>건
            </div>
          </h3>
          <div className='my_table_wrap drug_table2 mb-25px'>
            <table className='my_table basic_table pd-0'>
              <colgroup>
                <col style={{ width: '5%' }} />
                <col style={{ width: '5%' }} />
                <col style={{ width: '7%' }} />
                <col />
                <col style={{ width: '5%' }} />
                <col style={{ width: '10%' }} />
                <col style={{ width: '10%' }} />
                <col style={{ width: '7%' }} />
                <col style={{ width: '230px ' }} />
              </colgroup>
              <thead>
                <tr>
                  <th>
                    <input type='checkbox' className='my_checkbox' />
                  </th>
                  <th>No.</th>
                  <th>분류</th>
                  <th>제목</th>
                  <th>첨부파일</th>
                  <th>작성자</th>
                  <th>작성일시</th>
                  <th>답변여부</th>
                  <th>관리</th>
                </tr>
              </thead>
              <tbody>
                <tr className='pointer'>
                  <td>
                    <input type='checkbox' className='my_checkbox' />
                  </td>
                  <td>11</td>
                  <td>사용법</td>
                  <td className='t-left'>
                    필독) 천사일지 업데이트 및 주의점
                    <span className='comment_count'>[10]</span>
                  </td>
                  <td>
                    <img
                      alt='icon'
                      src={`${import.meta.env.VITE_URL_PATH}/assets/icons/photo-icon-active.svg`}
                    />
                  </td>
                  <td>김수민</td>
                  <td>
                    <b>2025.05.07</b> 14:07
                  </td>
                  <td className='t-red'>미답변</td>
                  <td>
                    <div className='radio_wrap flex_center'>
                      <div className='radio_group'>
                        <input type='radio' id='op1' name='options1' />
                        <label htmlFor='op1'>공개</label>
                      </div>
                      <div className='radio_group'>
                        <input type='radio' id='op2' name='options1' />
                        <label htmlFor='op2'>비공개</label>
                      </div>
                    </div>
                  </td>
                </tr>
                {[10, 9, 8, 7, 6, 5, 4, 3, 2, 1].map((item) => (
                  <tr className='pointer'>
                    <td>
                      <input type='checkbox' className='my_checkbox' />
                    </td>
                    <td>{item}</td>
                    <td>기타</td>
                    <td className='t-left'>서비스 점검 안내</td>
                    <td>
                      <img
                        alt='icon'
                        src={`${import.meta.env.VITE_URL_PATH}/assets/icons/photo-icon-default.svg`}
                      />
                    </td>
                    <td>이한울</td>
                    <td>
                      <b>2025.05.07</b> 14:07
                    </td>
                    <td>답변완료</td>
                    <td>
                      <div className='radio_wrap flex_center'>
                        <div className='radio_group'>
                          <input type='radio' id='op3' name='options2' />
                          <label htmlFor='op3'>공개</label>
                        </div>
                        <div className='radio_group'>
                          <input type='radio' id='op4' name='options2' />
                          <label htmlFor='op4'>비공개</label>
                        </div>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className='flex_row_between'>
            <TotalBtnPublish
              btnText='선택 삭제'
              className='line w-95px h-46px'
            />

            <TotalBtnPublish
              btnText='작성하기'
              className='color1 color1_2 w-92px h-46px'
            />
          </div>
        </section>
      </div>
    </>
  );
};

export default AdminQnAListPublish;
