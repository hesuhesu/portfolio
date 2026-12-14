import React, { useState } from 'react';
import PageLocalNavPublish from '../../common/components/navigation/PageLocalNavPublish';
import TotalBtnPublish from '../../common/components/button/TotalBtnPublish';

const AdminManagePublish3 = () => {
  //table 정렬
  const [sortStates, setSortStates] = useState({
    sort1: 'down' as 'down' | 'up',
    sort2: 'down' as 'down' | 'up',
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
        <PageLocalNavPublish menu1='관리자페이지' menu2='말풍선 관리' />
        <section className='filter_wrap'>
          <div className='filter_contents'>
            <span className='filter_text'>검색</span>
            <input
              type='text'
              className='my_input w-300px'
              placeholder='검색어를 입력해주세요.'
            />
            <TotalBtnPublish
              btnText='검색'
              className='color2 w-70px filter_btn'
            />
          </div>
        </section>

        <section className='page_contents_wrap'>
          <h3 className='title mb-25px'>
            말풍선 관리 목록
            <div className='result_count'>
              <span className='point'>10</span>건
            </div>
          </h3>
          <div
            className='my_table_wrap drug_table2 mb-25px'
            style={{ maxHeight: '683px' }}
          >
            <table className='my_table basic_table pd-0'>
              <colgroup>
                <col style={{ width: '3.87%' }} />
                <col style={{ width: '22.10%' }} />
                <col style={{ width: '22.10%' }} />
                <col style={{ width: '5.52%' }} />
                <col style={{ width: '6.63%' }} />
                <col style={{ width: '5.52%' }} />
                <col style={{ width: '6.63%' }} />
                <col style={{ width: '170px' }} />
                <col />
                <col style={{ width: '100px' }} />
              </colgroup>
              <thead>
                <tr>
                  <th>No.</th>
                  <th
                    className={`sort sort_${sortStates.sort1}`}
                    onClick={() => toggleSort('sort1')}
                  >
                    <span>제목</span>
                  </th>
                  <th
                    className={`sort sort_${sortStates.sort2}`}
                    onClick={() => toggleSort('sort2')}
                  >
                    <span>내용</span>
                  </th>
                  <th>작성자</th>
                  <th>작성일시</th>
                  <th>수정자</th>
                  <th>수정일시</th>
                  <th>사용여부</th>
                  <th>비고</th>
                  <th>수정</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>1</td>
                  <td className='t-left pe-12px'>
                    메인페이지
                    <br />
                    위치 어디
                  </td>
                  <td className='t-left pe-12px'>
                    메인페이지 내용 설명
                    <br />
                    메인페이지 내용 설명
                    <br />
                    메인페이지 내용 설명
                    <br />
                    메인페이지 내용 설명
                    <br />
                    메인페이지 내용 설명
                    <br />
                    메인페이지 내용 설명
                    <br />
                    메인페이지 내용 설명
                    <br />
                    메인페이지 내용 설명
                    <br />
                    메인페이지 내용 설명
                    <br />
                    메인페이지 내용 설명
                  </td>
                  <td>관리자</td>
                  <td>2025.07.01</td>
                  <td>힐링샘</td>
                  <td>2025.07.28</td>
                  <td>
                    <div className='radio_wrap flex_center'>
                      <div className='radio_group'>
                        <input type='radio' id='op1' name='options1' />
                        <label htmlFor='op1'>사용</label>
                      </div>
                      <div className='radio_group'>
                        <input type='radio' id='op2' name='options1' />
                        <label htmlFor='op2'>미사용</label>
                      </div>
                    </div>
                  </td>
                  <td className='t-left pe-12px'>비고내용</td>
                  <td>
                    <TotalBtnPublish
                      btnText='수정'
                      className='color3 mini_table_btn h-30px w-60px'
                    />
                  </td>
                </tr>
                <tr>
                  <td>2</td>
                  <td className='t-left pe-12px'>요/보호자 등록 건강상태</td>
                  <td className='t-left pe-12px'>
                    요/보호자 등록 건강상태 내용 설명
                    <br />
                    요/보호자 등록 건강상태 내용 설명
                    <br />
                    요/보호자 등록 건강상태 내용 설명
                    <br />
                    요/보호자 등록 건강상태 내용 설명
                    <br />
                    요/보호자 등록 건강상태 내용 설명
                    <br />
                    요/보호자 등록 건강상태 내용 설명
                    <br />
                    요/보호자 등록 건강상태 내용 설명
                    <br />
                    요/보호자 등록 건강상태 내용 설명
                    <br />
                    요/보호자 등록 건강상태 내용 설명
                    <br />
                    요/보호자 등록 건강상태 내용 설명
                  </td>
                  <td>관리자</td>
                  <td>2025.07.01</td>
                  <td>힐링샘</td>
                  <td>2025.07.28</td>
                  <td>
                    <div className='radio_wrap flex_center'>
                      <div className='radio_group'>
                        <input type='radio' id='op1' name='options1' />
                        <label htmlFor='op1'>사용</label>
                      </div>
                      <div className='radio_group'>
                        <input type='radio' id='op2' name='options1' />
                        <label htmlFor='op2'>미사용</label>
                      </div>
                    </div>
                  </td>
                  <td className='t-left pe-12px'>비고내용</td>
                  <td>
                    <TotalBtnPublish
                      btnText='수정'
                      className='color3 mini_table_btn h-30px w-60px'
                    />
                  </td>
                </tr>
                {Array.from({ length: 10 }, (_, i) => (
                  <tr>
                    <td>{i + 3}</td>
                    <td className='t-left pe-12px'>맞춤처방 관리 처방</td>
                    <td className='t-left pe-12px'>
                      맞춤처방 관리 처방 내용 설명
                    </td>
                    <td>관리자</td>
                    <td>2025.07.01</td>
                    <td>힐링샘</td>
                    <td>2025.07.28</td>
                    <td>
                      <div className='radio_wrap flex_center'>
                        <div className='radio_group'>
                          <input type='radio' id='op1' name='options1' />
                          <label htmlFor='op1'>사용</label>
                        </div>
                        <div className='radio_group'>
                          <input type='radio' id='op2' name='options1' />
                          <label htmlFor='op2'>미사용</label>
                        </div>
                      </div>
                    </td>
                    <td className='t-left pe-12px'>비고내용</td>
                    <td>
                      <TotalBtnPublish
                        btnText='수정'
                        className='color3 mini_table_btn h-30px w-60px'
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className='flex_row_between'>
            <div className='guide_text_wrap'>
              <div className='guide_icon' />
              <p>안내문구</p>
            </div>

            <TotalBtnPublish btnText='저장' className='color1 w-95px h-46px' />
          </div>
        </section>
      </div>
    </>
  );
};

export default AdminManagePublish3;
