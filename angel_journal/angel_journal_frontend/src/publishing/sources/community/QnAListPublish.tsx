import React, { useState } from 'react';
import PageLocalNavPublish from '../../common/components/navigation/PageLocalNavPublish';
import SelectBoxPublish from '../../common/components/selectbox/SelectBoxPublish';
import TotalBtnPublish from '../../common/components/button/TotalBtnPublish';
import SingleDatepicker from '../../../common/components/datepicker/SingleDatepicker';
import { Tooltip } from 'react-tooltip';

const QnAListPublish = () => {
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
              className='my_input w-300px mr-20px'
              placeholder='검색어를 입력하세요.'
            />
            <div className='checkbox_group mr-10px'>
              <input type='checkbox' className='my_checkbox' id='op1' />
              <label htmlFor='op1' className='login_label'>
                내 문의글 보기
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
            Q&A 목록
            <div className='result_count'>
              <span className='point'>10</span>건
            </div>
          </h3>
          <div className='my_table_wrap drug_table2 mb-25px'>
            <table className='my_table basic_table pd-0'>
              <colgroup>
                <col style={{ width: '6.08%' }} />
                <col style={{ width: '110px' }} />
                <col />
                <col style={{ width: '5%' }} />
                <col style={{ width: '8%' }} />
                <col style={{ width: '11.88%' }} />
                <col style={{ width: '110px' }} />
              </colgroup>
              <thead>
                <tr>
                  <th>No.</th>
                  <th>분류</th>
                  <th>제목</th>
                  <th>첨부파일</th>
                  <th>작성자</th>
                  <th>작성일시</th>
                  <th>답변여부</th>
                </tr>
              </thead>
              <tbody>
                <tr className='pointer'>
                  <td>11</td>
                  <td>사용법</td>
                  <td className='t-left'>
                    <div className='flex_row_center'>
                      <span className='new'>N</span>
                      필독) 천사일지 업데이트 및 주의점
                    </div>
                  </td>
                  <td>
                    <img
                      alt='icon'
                      src={`${import.meta.env.VITE_URL_PATH}/assets/icons/photo-icon-active.svg`}
                    />
                  </td>
                  <td>김*민</td>
                  <td>
                    <b>2025.05.07</b> 14:07
                  </td>
                  <td className='t-red'>미답변</td>
                </tr>
                {[10, 9, 8, 7, 6, 5, 4, 3, 2, 1].map((item) => (
                  <tr className='pointer'>
                    <td>{item}</td>
                    <td>기타</td>
                    <td className='t-left'>
                      <div className='flex_row_center'>
                        {/* <span className='new'>N</span> */}
                        서비스 점검 안내
                        <span className='comment_count'>[1]</span>
                      </div>
                    </td>
                    <td>
                      <img
                        alt='icon'
                        src={`${import.meta.env.VITE_URL_PATH}/assets/icons/photo-icon-default.svg`}
                      />
                    </td>
                    <td>문*정</td>
                    <td>
                      <b>2025.05.07</b> 14:07
                    </td>
                    <td>답변완료</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className='flex_end'>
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

export default QnAListPublish;
