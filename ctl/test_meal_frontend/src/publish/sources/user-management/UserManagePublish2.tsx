import { useState } from 'react';
import TotalBtnPublish from '../../common/components/button/TotalBtnPublish';
import PaginationPublish from '../../common/components/pagination/PaginationPublish';
import CustomSelectPublish from '../../common/components/selectbox/CustomSelectPublish';
import DateSinglePicker from '../../common/components/datepicker/DateSinglePicker';

const UserManagePublish2 = () => {
  const [activeTab, setActiveTab] = useState<'tab1' | 'tab2' | 'tab3' | 'tab4'>(
    'tab1',
  );

  const menuItems = [
    '대시보드',
    '데일리 리포트',
    '선적서류 관리',
    '특이사항 관리',
    '업무 진행 현황',
    '승인 처리',
    '사용자 관리',
    '업체 관리',
    'Rule 관리',
  ];

  const [sort, setSort] = useState<'up' | 'down' | ''>('');

  const toggleSort = () => {
    setSort((prev) => (prev === '' ? 'up' : prev === 'up' ? 'down' : ''));
  };

  return (
    <>
      <h3 className='title mb-26px'>사용자 관리​</h3>
      <section className='filter_sec mb-20px'>
        <article className='filter_contents_wrap'>
          <div className='select-label'>
            <span>검색어</span>
          </div>
          <input
            type='text'
            className='my_input w-280px'
            placeholder='이름/아이디/부서/이메일'
          />
        </article>
        <CustomSelectPublish
          options={[{ value: 'option1', label: '전체' }]}
          defaultValue='option1'
          className='w-200px'
          selectLabel='직책'
        />
        <TotalBtnPublish btnText='검색' className='color2 search' />
      </section>

      <div className='grid_2_wrap g-20px'>
        <section className='contents_sec'>
          <div className='contents_header'>
            <p className='c_header_title'>사용자 목록</p>
            <div className='flex_row_center g-10px'>
              <TotalBtnPublish
                btnText='내보내기'
                className='line upload plr-12px'
              />
              <TotalBtnPublish btnText='+ 사용자 추가' className='color1' />
            </div>
          </div>
          <div className='contents_sec_main plr-0px pt-15px'>
            <div className='menu_tab_btn_wrap mb-20px'>
              <button
                className={`tab-btn ${activeTab === 'tab1' ? 'active' : ''}`}
                onClick={() => setActiveTab('tab1')}
              >
                전체
              </button>
              <button
                className={`tab-btn ${activeTab === 'tab2' ? 'active' : ''}`}
                onClick={() => setActiveTab('tab2')}
              >
                활성
              </button>
              <button
                className={`tab-btn ${activeTab === 'tab3' ? 'active' : ''}`}
                onClick={() => setActiveTab('tab3')}
              >
                유휴
              </button>
              <button
                className={`tab-btn ${activeTab === 'tab4' ? 'active' : ''}`}
                onClick={() => setActiveTab('tab4')}
              >
                잠김
              </button>
            </div>

            <div className='plr-20px'>
              <div className='search_result mb-20px'>
                검색 결과 <b>36</b>건
              </div>
              <div className='table_wrap table_border mb-20px'>
                <table className='my_table'>
                  <colgroup>
                    <col style={{ width: '60px' }} />
                    <col style={{ width: '24%' }} />
                    <col style={{ width: '30%' }} />
                    <col style={{ width: '16%' }} />
                    <col style={{ width: '21%' }} />
                  </colgroup>
                  <thead>
                    <tr>
                      <th onClick={toggleSort}>
                        No.
                        <div className={sort ? `sort ${sort}` : 'sort'} />
                      </th>
                      <th onClick={toggleSort}>
                        아이디
                        <div className={sort ? `sort ${sort}` : 'sort'} />
                      </th>
                      <th onClick={toggleSort}>
                        이름/부서
                        <div className={sort ? `sort ${sort}` : 'sort'} />
                      </th>
                      <th onClick={toggleSort}>
                        직책
                        <div className={sort ? `sort ${sort}` : 'sort'} />
                      </th>
                      <th onClick={toggleSort}>
                        상태
                        <div className={sort ? `sort ${sort}` : 'sort'} />
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {Array.from({ length: 15 }).map((_, i) => (
                      <tr key={i} className='pointer'>
                        <td>{i + 1}</td>
                        <td className='t-left'>kim.jh</td>
                        <td className='t-left'>김지훈 · 플랫폼개발팀</td>
                        <td>팀장</td>
                        <td>
                          {i % 3 === 0 && (
                            <span className='status dot green'>활성</span>
                          )}
                          {i % 3 === 1 && (
                            <span className='status dot orange'>유휴</span>
                          )}
                          {i % 3 === 2 && (
                            <span className='status dot red2'>잠김</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className='contents_bottom_wrap'>
                <PaginationPublish />
              </div>
            </div>
          </div>
        </section>

        <section className='contents_sec'>
          <div className='contents_header ptb-17px'>
            <div className='flex_row_center g-14px'>
              <img
                alt='사용자 icon'
                src={`${import.meta.env.VITE_BASE_URL}/assets/icons/ico_user.svg`}
                width={39}
                height={39}
              />
              <div className='flex_col g-6px'>
                <div className='flex_row_center g-10px'>
                  <b className='f-700'>김지훈</b>
                  <span className='status lightgrey'>책임</span>
                  <span className='status dot green'>활성</span>
                </div>
                <span className='f-12px lh-140 t-grey'>
                  @yoon.hr · 재무팀 · harim.yoon@ctl.co.kr
                </span>
              </div>
            </div>
            <TotalBtnPublish
              btnText='비밀번호 초기화'
              className='line key plr-12px'
            />
          </div>
          <div className='contents_sec_main'>
            <b className='f-14px mb-20px'>기본 정보</b>
            <div className='grid_2_wrap g-20px gtb-12px mb-20px'>
              <label className='flex_col g-10px' htmlFor='name'>
                <p className='grid_label'>
                  이름<span className='required'>*</span>
                </p>
                <input
                  type='text'
                  id='name'
                  name='name'
                  className='my_input grid_input'
                />
              </label>
              <label className='flex_col g-10px' htmlFor='userId'>
                <p className='grid_label'>아이디</p>
                <input
                  type='text'
                  id='userId'
                  name='userId'
                  className='my_input grid_input'
                />
              </label>
              <div className='flex_col g-10px'>
                <p className='grid_label'>직책</p>
                <CustomSelectPublish
                  options={[{ value: 'option1', label: '팀장' }]}
                  defaultValue='option1'
                  className='h-36px br-dc'
                />
              </div>
              <div className='flex_col g-10px'>
                <p className='grid_label'>부서</p>
                <CustomSelectPublish
                  options={[{ value: 'option1', label: '플랫폼개발팀' }]}
                  defaultValue='option1'
                  className='h-36px br-dc'
                />
              </div>
              <label className='flex_col g-10px' htmlFor='email'>
                <p className='grid_label'>
                  이메일<span className='required'>*</span>
                </p>
                <input
                  type='email'
                  id='email'
                  name='email'
                  className='my_input grid_input'
                />
              </label>
              <label className='flex_col g-10px' htmlFor='phone'>
                <p className='grid_label'>전화번호</p>
                <input
                  type='text'
                  id='phone'
                  name='phone'
                  className='my_input grid_input'
                />
              </label>
              <div className='flex_col g-10px'>
                <p className='grid_label'>입사일</p>
                <DateSinglePicker inputClassName='single_date' />
              </div>
              <label className='flex_col g-10px' htmlFor='lastAccess'>
                <p className='grid_label'>최근 접속</p>
                <input
                  type='text'
                  id='lastAccess'
                  name='lastAccess'
                  className='my_input grid_input'
                />
              </label>
            </div>

            <b className='f-14px mb-20px'>기본 정보</b>
            <div className='table_wrap table_border mb-20px'>
              <table className='my_table '>
                <colgroup>
                  <col style={{ width: '44%' }} />
                </colgroup>
                <thead>
                  <tr>
                    <th onClick={toggleSort}>
                      메뉴/권한 항목
                      <div className={sort ? `sort ${sort}` : 'sort'} />
                    </th>
                    <th onClick={toggleSort}>
                      조회
                      <div className={sort ? `sort ${sort}` : 'sort'} />
                    </th>
                    <th onClick={toggleSort}>
                      추가/수정
                      <div className={sort ? `sort ${sort}` : 'sort'} />
                    </th>
                    <th onClick={toggleSort}>
                      삭제
                      <div className={sort ? `sort ${sort}` : 'sort'} />
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {menuItems.map((item, index) => (
                    <tr key={index}>
                      <td className='t-left'>{item}</td>
                      <td>
                        <input type='checkbox' className='my_checkbox' />
                      </td>
                      <td>
                        <input type='checkbox' className='my_checkbox' />
                      </td>
                      <td>
                        <input type='checkbox' className='my_checkbox' />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className='flex_row_center flex_end g-10px'>
              <TotalBtnPublish btnText='취소' className='lightgrey' />
              <TotalBtnPublish btnText='저장' className='color1' />
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default UserManagePublish2;
