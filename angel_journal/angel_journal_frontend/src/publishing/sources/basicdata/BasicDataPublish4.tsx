import React, { useState } from 'react';
import PageLocalNavPublish from '../../common/components/navigation/PageLocalNavPublish';
import TotalBtnPublish from '../../common/components/button/TotalBtnPublish';
import CheckBoxGroupPublish from '../../common/components/checkbox/CheckBoxGroupPublish';

const BasicDataPublish4 = () => {
  const [selectedSymptoms, setSelectedSymptoms] = useState<number[]>([]);

  const symptomItems = [
    { id: 1, label: '외상' },
    { id: 2, label: '두통' },
    { id: 3, label: '호흡기' },
    { id: 4, label: '소화기' },
    { id: 5, label: '피부과' },
    { id: 6, label: '안과' },
    { id: 7, label: '근골격계' },
    { id: 8, label: '이비인후' },
    { id: 9, label: '비뇨생식' },
    { id: 10, label: '구강치아' },
    { id: 11, label: '순환기' },
    { id: 12, label: '신경계' },
    { id: 13, label: '감염병' },
    { id: 14, label: '정신건강' },
    { id: 15, label: '기타' },
  ];

  return (
    <div className='common_page_wrap2'>
      <PageLocalNavPublish menu1='기본자료' menu2='맞춤처방관리' />
      <section className='filter_wrap'>
        <div className='filter_contents'>
          <span className='filter_text'>검색</span>
          <input
            type='text'
            className='my_input w-230px'
            placeholder='검색할 증상을 입력해주세요.'
          />
          <TotalBtnPublish
            btnText='검색'
            className='color2 w-70px filter_btn me-10px'
          />
        </div>
        <div className='filter_contents w-100 mt-15px mb-15px'>
          <span className='filter_text'>계통</span>
          <div className='checkbox_wrap mt-0px'>
            <CheckBoxGroupPublish
              items={symptomItems}
              selectedIds={selectedSymptoms}
              onChange={setSelectedSymptoms}
            />
          </div>
        </div>
      </section>
      <section className='page_contents_wrap'>
        <div className='flex_row_between mb-25px'>
          <h3 className='title'>
            맞춤처방관리 목록
            <div className='result_count'>
              <span className='point'>10</span>건
            </div>
          </h3>
          <div className='guide_text_wrap'>
            <div className='guide_icon' />
            <p>
              맞춤처방으로 등록하면 일지 작성 시, 처방 입력란에 등록 처방이 자동
              표시되어 한번의 클릭으로 빠르게 입력 가능
            </p>
          </div>
        </div>
        <div className='my_table_wrap setting_table'>
          <table className='my_table basic_table pd-0'>
            <colgroup>
              <col style={{ width: '60px' }} />
              <col style={{ width: '60px' }} />
              <col style={{ width: '60px' }} />
              <col style={{ width: '140px' }} />
              <col />
              <col />
            </colgroup>
            <thead>
              <tr>
                <th>
                  <div className='table_move_icon'> </div>
                </th>

                <th>
                  <input type='checkbox' className='my_checkbox' />
                </th>
                <th>No.</th>
                <th>계통</th>
                <th>상세증상</th>
                <th>맞춤처방관리</th>
              </tr>
            </thead>
            <tbody>
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((item) => (
                <tr>
                  <td>
                    <div className='table_move_icon'> </div>
                  </td>
                  <td>
                    <input type='checkbox' className='my_checkbox' />
                  </td>
                  <td>{item + 1}</td>
                  <td>근골격계</td>

                  <td className='t-left pe-14px'>
                    <div className='flex_row_center_wrap'>
                      <span className='add_text'>
                        빈혈의심
                        <button className='delete_icon' />
                      </span>
                      <span className='add_text'>
                        저림증상
                        <button className='delete_icon' />
                      </span>
                    </div>
                  </td>
                  <td className='t-left pe-14px'>
                    <div className='flex_row_center_wrap'>
                      <span className='add_text'>
                        타이네롤
                        <button className='delete_icon' />
                        <button className='pill_icon' />
                      </span>
                      <span className='add_text'>
                        침상안정
                        <button className='delete_icon' />
                      </span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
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
          <TotalBtnPublish btnText='선택 삭제' className='line w-92px h-46px' />

          <div className='flex_row g-8px'>
            <TotalBtnPublish
              btnText='엑셀 다운로드'
              className='excel w-123px h-46px'
            />
            <TotalBtnPublish btnText='인쇄' className='line w-92px h-46px' />
            <TotalBtnPublish btnText='저장' className='color1 w-92px h-46px' />
          </div>
        </div>
      </section>
    </div>
  );
};

export default BasicDataPublish4;
