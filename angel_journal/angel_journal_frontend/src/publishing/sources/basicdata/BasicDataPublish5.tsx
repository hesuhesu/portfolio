import React, { useState } from 'react';
import PageLocalNavPublish from '../../common/components/navigation/PageLocalNavPublish';
import SelectBoxPublish from '../../common/components/selectbox/SelectBoxPublish';
import TotalBtnPublish from '../../common/components/button/TotalBtnPublish';
import { Tab, Tabs } from 'react-bootstrap';
import CheckBoxGroupPublish from '../../common/components/checkbox/CheckBoxGroupPublish';

const BasicDataPublish5 = () => {
  return (
    <div className='common_page_wrap2'>
      <PageLocalNavPublish menu1='기본자료' menu2='병명등록' />
      <section className='filter_wrap'>
        <div className='filter_contents'>
          <span className='filter_text'>병명</span>
          <input
            type='text'
            className='my_input w-230px'
            placeholder='병명을 입력해주세요.'
          />
          <TotalBtnPublish
            btnText='검색'
            className='color2 w-70px filter_btn me-10px'
          />
          <p className='filter_error'>검색한 병명을 찾을 수 없습니다.</p>
        </div>
      </section>
      <section className='page_contents_wrap'>
        <h3 className='title mb-25px'>병명등록 목록</h3>

        <div className='my_table_wrap disease_table'>
          <table className='my_table basic_table pd-6'>
            <colgroup>
              {Array.from({ length: 17 }, (_, i) => (
                <col key={i} style={{ width: `${100 / 17}%` }} />
              ))}
            </colgroup>
            <thead>
              <tr>
                <th>외상</th>
                <th>두통</th>
                <th>호흡기</th>
                <th>소화기</th>
                <th>순환기</th>
                <th>정신건강</th>
                <th>신경계</th>
                <th>내분비</th>
                <th>화상</th>
                <th>피부과</th>
                <th>근골격</th>
                <th>구강치아</th>
                <th>이비인후</th>
                <th>안과</th>
                <th>비뇨생식</th>
                <th>감염병</th>
                <th>기타</th>
              </tr>
            </thead>
            <tbody>
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((item) => (
                <tr>
                  {Array.from({ length: 17 }, (_, i) => (
                    <td>
                      <div className='disease_order'>
                        <span>두통</span>
                        <div className='order_btns'>
                          <button className='up' />
                          <button className='down' />
                        </div>
                      </div>
                    </td>
                  ))}
                </tr>
              ))}
              <tr>
                {Array.from({ length: 17 }, (_, i) => (
                  <td className='highlight'>
                    <div className='disease_order'>
                      <span>두통</span>
                      <div className='order_btns'>
                        <button className='up' />
                        <button className='down' />
                      </div>
                    </div>
                  </td>
                ))}
              </tr>
            </tbody>
            <tfoot>
              <tr>
                {Array.from({ length: 17 }, (_, i) => (
                  <td>
                    <input
                      type='text'
                      className='my_input table_input t-center'
                      placeholder='내용 입력'
                    />
                  </td>
                ))}
              </tr>
            </tfoot>
          </table>
        </div>
        <div className='table_row_add_sec'>
          <span>
            하단에
            <div className='add_btns_wrap'>
              <button>-</button>
              <input type='text' defaultValue={1} />
              <button>+</button>
            </div>
            개씩 행을 추가합니다.
          </span>
          <button className='color1'>+ 추가</button>
        </div>

        <div className='flex_row_between'>
          <div className='flex_row g-8px'>
            <TotalBtnPublish btnText='초기화' className='line w-95px h-46px' />
            <TotalBtnPublish
              btnText='순서정렬'
              className='line filter h-46px'
            />
          </div>

          <TotalBtnPublish btnText='저장' className='color1 w-92px h-46px' />
        </div>
      </section>
    </div>
  );
};

export default BasicDataPublish5;
