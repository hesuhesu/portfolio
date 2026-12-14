import React, { useState } from 'react';
import PageLocalNavPublish from '../../common/components/navigation/PageLocalNavPublish';
import SelectBoxPublish from '../../common/components/selectbox/SelectBoxPublish';
import TotalBtnPublish from '../../common/components/button/TotalBtnPublish';

const AdminManagePublish1 = () => {
  //table 정렬
  const [sortStates, setSortStates] = useState({
    sort1: 'down' as 'down' | 'up',
    sort2: 'down' as 'down' | 'up',
    sort3: 'down' as 'down' | 'up',
    sort4: 'down' as 'down' | 'up',
    sort5: 'down' as 'down' | 'up',
    sort6: 'down' as 'down' | 'up',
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
        <PageLocalNavPublish menu1='관리자페이지' menu2='회원정보 관리' />
        <section className='filter_wrap'>
          <div className='filter_contents line'>
            <span className='filter_text'>옵션</span>
            <SelectBoxPublish className='filter_select w-120px mr-10px' />
            <input
              type='text'
              className='my_input w-260px'
              placeholder='검색어를 입력해주세요.'
            />
          </div>
          <div className='filter_contents'>
            <span className='filter_text'>사용 여부</span>
            <SelectBoxPublish className='filter_select w-120px' />
            <TotalBtnPublish
              btnText='검색'
              className='color2 w-70px filter_btn'
            />
          </div>
        </section>

        <section className='page_contents_wrap'>
          <h3 className='title mb-25px'>
            회원정보 관리 목록
            <div className='result_count'>
              <span className='point'>10</span>건
            </div>
          </h3>
          <div className='my_table_wrap drug_table2 mb-25px'>
            <table className='my_table basic_table pd-0'>
              <colgroup>
                <col style={{ width: '3.31%' }} />
                <col style={{ width: '3.31%' }} />
                <col style={{ width: '6.63%' }} />
                <col style={{ width: '4.97%' }} />
                <col style={{ width: '8.84%' }} />
                <col style={{ width: '6.63%' }} />
                <col style={{ width: '3.31%' }} />
                <col style={{ width: '6.63%' }} />
                <col style={{ width: '7.73%' }} />
                <col style={{ width: '6%' }} />
                <col style={{ width: '7.73%' }} />
                <col style={{ width: '10.50%' }} />
                <col />
                <col style={{ width: '5.52%' }} />
                <col style={{ width: '5.52%' }} />
                <col style={{ width: '80px' }} />
              </colgroup>
              <thead>
                <tr>
                  <th>
                    <input type='checkbox' className='my_checkbox' />
                  </th>
                  <th>No.</th>
                  <th>아이디</th>
                  <th>이름</th>
                  <th
                    className={`sort sort_${sortStates.sort1}`}
                    onClick={() => toggleSort('sort1')}
                  >
                    <span>학교명</span>
                  </th>
                  <th
                    className={`sort sort_${sortStates.sort2}`}
                    onClick={() => toggleSort('sort2')}
                  >
                    <span>사업자번호</span>
                  </th>
                  <th>지역</th>
                  <th
                    className={`sort sort_${sortStates.sort3}`}
                    onClick={() => toggleSort('sort3')}
                  >
                    <span>천사방 레벨</span>
                  </th>
                  <th>핸드폰번호</th>
                  <th
                    className={`sort sort_${sortStates.sort4}`}
                    onClick={() => toggleSort('sort4')}
                  >
                    <span>로그인 횟수</span>
                  </th>
                  <th
                    className={`sort sort_${sortStates.sort5}`}
                    onClick={() => toggleSort('sort5')}
                  >
                    <span>사용자 등록일</span>
                  </th>
                  <th
                    className={`sort sort_${sortStates.sort6}`}
                    onClick={() => toggleSort('sort6')}
                  >
                    <span>접속상태</span>
                  </th>
                  <th>현재 이용중인 메뉴</th>
                  <th>사용여부</th>
                  <th>관리자 메모</th>
                  <th>관리</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <input type='checkbox' className='my_checkbox' />
                  </td>
                  <td>11</td>
                  <td>abcde123</td>
                  <td>김힐링</td>
                  <td>금촌초등학교</td>
                  <td>1234512345</td>
                  <td>경기</td>
                  <td>0</td>
                  <td>010-1245-5678</td>
                  <td>5</td>
                  <td>2025.07.24</td>
                  <td className='pointer t-blue2'>최종 접속일 2025.08.13</td>
                  <td>메인페이지</td>
                  <td className='t-green'>사용중</td>
                  <td className='t-left'>메모</td>
                  <td>
                    <TotalBtnPublish
                      btnText='수정 '
                      className='color3 mini_table_btn h-30px w-60px'
                    />
                  </td>
                </tr>
                {Array.from({ length: 10 }, (_, i) => (
                  <tr>
                    <td>
                      <input type='checkbox' className='my_checkbox' />
                    </td>
                    <td key={i}>{9 - i + 1}</td>
                    <td>abcde123</td>
                    <td>김힐링</td>
                    <td>금촌초등학교</td>
                    <td>1234512345</td>
                    <td>경기</td>
                    <td>0</td>
                    <td>010-1245-5678</td>
                    <td>5</td>
                    <td>2025.07.24</td>
                    <td className='pointer t-green'>접속중</td>
                    <td>메인페이지</td>
                    <td className='pointer'>사용 해제</td>
                    <td className='t-left'>메모</td>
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
            <div className='flex_row g-20px'>
              <TotalBtnPublish
                btnText='선택 삭제'
                className='line w-95px h-46px'
              />
              <div className='guide_text_wrap'>
                <div className='guide_icon' />
                <p>안내문구</p>
              </div>
            </div>

            <div className='flex_row g-10px'>
              <TotalBtnPublish
                btnText='계정인증방법 설정'
                className='account w-150px h-46px'
              />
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

export default AdminManagePublish1;
