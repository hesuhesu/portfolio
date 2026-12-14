import { useState } from 'react';
import TotalBtnPublish from '../../common/components/button/TotalBtnPublish';
import PaginationPublish from '../../common/components/pagination/PaginationPublish';
import CustomSelectPublish from '../../common/components/selectbox/CustomSelectPublish';

const WorksiteManagePublish2 = () => {
  const [activeTab, setActiveTab] = useState<'tab1' | 'tab2' | 'tab3'>('tab1');

  const handleTabClick = (tab: 'tab1' | 'tab2' | 'tab3') => {
    setActiveTab(tab);
  };

  const [isActive, setIsActive] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);

  const handleToggleStatus = () => {
    setIsActive(!isActive);
  };

  const handleEditToggle = () => {
    setIsEditMode(!isEditMode);
  };

  return (
    <>
      <div className='main_contents_sec'>
        <section className='main_filter mb-16px'>
          <div className='tab_wrap'>
            <button
              className={`tab-btn ${activeTab === 'tab1' ? 'active' : ''}`}
              onClick={() => handleTabClick('tab1')}
            >
              기본 정보
            </button>
            <button
              className={`tab-btn ${activeTab === 'tab2' ? 'active' : ''}`}
              onClick={() => handleTabClick('tab2')}
            >
              멤버 관리
            </button>
            <button
              className={`tab-btn ${activeTab === 'tab3' ? 'active' : ''}`}
              onClick={() => handleTabClick('tab3')}
            >
              거래처 관리
            </button>
          </div>
          {activeTab === 'tab2' && (
            <>
              <CustomSelectPublish
                options={[{ value: 'option1', label: '팀 전체' }]}
                // onSelect={handleSelect}
                defaultValue='option1'
                className='w-180px'
              />
              <CustomSelectPublish
                options={[
                  { value: 'option1', label: '전체' },
                  { value: 'option2', label: '승인' },
                  { value: 'option3', label: '대기' },
                ]}
                // onSelect={handleSelect}
                defaultValue='option1'
                className='w-106px'
              />
              <div className='sc_input_wrap w-260px'>
                <input
                  type='text'
                  className='my_input search_input'
                  placeholder='이름/연락처'
                />
                <button className='search-btn-icon' />
              </div>
            </>
          )}
          {activeTab === 'tab3' && (
            <>
              <div className='sc_input_wrap w-260px'>
                <input
                  type='text'
                  className='my_input search_input'
                  placeholder='거래처명/대표자/연락처​'
                />
                <button className='search-btn-icon' />
              </div>
            </>
          )}
        </section>
        <section className='main_contents'>
          {activeTab === 'tab1' && (
            <>
              <h3 className='title mb-20px mt-5px'>기본 정보</h3>
              <div className='table_wrap mb-16px'>
                <table
                  className='my_table web_table col_table c-left'
                  style={{ minWidth: '100%' }}
                >
                  <colgroup>
                    <col style={{ width: '140px' }} />
                    <col style={{ width: '' }} />
                    <col style={{ width: '140px' }} />
                    <col style={{ width: '' }} />
                  </colgroup>
                  <tbody>
                    <tr>
                      <th>
                        회사명<span className='required'>*</span>
                      </th>
                      <td>
                        {isEditMode ? (
                          <input type='text' className='my_input' />
                        ) : (
                          <span>회사 A</span>
                        )}
                      </td>
                      <th>상태</th>
                      <td>
                        <span className='status m-0 a'>활성</span>
                      </td>
                    </tr>
                    <tr>
                      <th>회사코드</th>
                      <td>
                        {isEditMode ? (
                          <input type='text' className='my_input' />
                        ) : (
                          <span>CO_251013001</span>
                        )}
                      </td>
                      <th>등록일</th>
                      <td>2025.10.13</td>
                    </tr>
                    <tr>
                      <th>
                        대표 관리자<span className='required'>*</span>
                      </th>
                      <td colSpan={3}>
                        {isEditMode ? (
                          <input type='text' className='my_input' />
                        ) : (
                          <span>홍길동</span>
                        )}
                      </td>
                    </tr>

                    <tr>
                      <th rowSpan={2}>주소</th>
                      <td colSpan={3}>
                        <div className='flex_row_center g-10px'>
                          {isEditMode ? (
                            <>
                              <span>
                                <input
                                  type='text'
                                  className='my_input w-88px'
                                />
                              </span>
                              <TotalBtnPublish
                                btnText='주소 찾기'
                                className='color1 h-36px'
                              />
                              <input type='text' className='my_input' />
                            </>
                          ) : (
                            <>
                              <span>06314</span>
                              <TotalBtnPublish
                                btnText='주소 찾기'
                                className='color1 h-36px'
                              />
                              <p>서울 금천구 가산디지털1로 168</p>
                            </>
                          )}
                        </div>
                      </td>
                    </tr>
                    <tr>
                      <td colSpan={3}>
                        {isEditMode ? (
                          <input type='text' className='my_input' />
                        ) : (
                          <span>우림라이온스 C동 1509호</span>
                        )}
                      </td>
                    </tr>
                    <tr>
                      <th>비고</th>
                      <td colSpan={3}>
                        {isEditMode ? (
                          <input type='text' className='my_input' />
                        ) : (
                          <span>참고사항</span>
                        )}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className='flex_end g-8px'>
                {isEditMode ? (
                  <>
                    <TotalBtnPublish
                      btnText='취소'
                      className='grey1'
                      onClick={handleEditToggle}
                    />
                    <TotalBtnPublish btnText='저장' className='color1' />
                  </>
                ) : (
                  <>
                    {isActive ? (
                      <TotalBtnPublish
                        btnText='활성화'
                        className='color3 w-88px'
                        onClick={handleToggleStatus}
                      />
                    ) : (
                      <TotalBtnPublish
                        btnText='비활성화'
                        className='grey2 w-88px'
                        onClick={handleToggleStatus}
                      />
                    )}
                    <TotalBtnPublish
                      btnText='수정'
                      className='grey1'
                      onClick={handleEditToggle}
                    />
                  </>
                )}
              </div>
            </>
          )}

          {activeTab === 'tab2' && (
            <>
              <div className='flex_row_between_center mb-14px'>
                <h3 className='title'>
                  멤버 목록<span className='point'>12</span>건
                </h3>
                <div className='flex_row g-8px'>
                  <TotalBtnPublish btnText='거절' className='red' />
                  <TotalBtnPublish btnText='수락' className='color1' />
                  <TotalBtnPublish btnText='팀 관리' className='color3' />
                </div>
              </div>
              <div className='table_wrap mb-16px'>
                <table
                  className='my_table web_table'
                  style={{ minWidth: '1690px' }}
                >
                  <colgroup>
                    <col style={{ width: '70px' }} />
                    <col style={{ width: '70px' }} />
                    <col style={{ width: '220px' }} />
                    <col style={{ width: '220px' }} />
                    <col style={{ width: '220px' }} />
                    <col />
                    <col style={{ width: '240px' }} />
                    <col style={{ width: '220px' }} />
                    <col style={{ width: '220px' }} />
                  </colgroup>
                  <thead>
                    <tr>
                      <th>
                        <input type='checkbox' className='my_checkbox' />
                      </th>
                      <th>No.</th>
                      <th>이름</th>
                      <th>권한</th>
                      <th>직무</th>
                      <th>소속</th>
                      <th>연락처</th>
                      <th>상태</th>
                      <th>승인자</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className='pointer active'>
                      <td>
                        <input
                          type='checkbox'
                          className='my_checkbox'
                          checked
                        />
                      </td>
                      <td>1</td>
                      <td>홍길동</td>
                      <td>팀장</td>
                      <td>배관</td>
                      <td>팀A</td>
                      <td>010-1234-5678</td>
                      <td>
                        <span className='status b'>대기</span>
                      </td>
                      <td>홍길동</td>
                    </tr>
                    {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13].map(
                      (item) => (
                        <tr className='pointer'>
                          <td>
                            <input type='checkbox' className='my_checkbox' />
                          </td>
                          <td>{item + 2}</td>
                          <td>홍길동</td>
                          <td>대표 관리자</td>
                          <td>자재</td>
                          <td>관리자</td>
                          <td>010-1234-5678</td>
                          <td>
                            <span className='status a'>승인</span>
                          </td>
                          <td>홍길동</td>
                        </tr>
                      ),
                    )}
                  </tbody>
                </table>
              </div>

              <PaginationPublish />
            </>
          )}

          {activeTab === 'tab3' && (
            <>
              <div className='flex_row_between_center mb-14px'>
                <h3 className='title'>
                  거래처 목록<span className='point'>12</span>건
                </h3>
                <TotalBtnPublish btnText='거래처 추가' className='color3' />
              </div>
              <div className='table_wrap mb-16px'>
                <table
                  className='my_table web_table'
                  style={{ minWidth: '1690px' }}
                >
                  <colgroup>
                    <col style={{ width: '70px' }} />
                    <col style={{ width: '260px' }} />
                    <col style={{ width: '200px' }} />
                    <col style={{ width: '200px' }} />
                    <col style={{ width: '260px' }} />
                    <col style={{ width: '300px' }} />
                    <col />
                  </colgroup>
                  <thead>
                    <tr>
                      <th>No.</th>
                      <th>거래처명</th>
                      <th>대표자</th>
                      <th>담당자명</th>
                      <th>담당 연락처</th>
                      <th>담당 이메일</th>
                      <th>비고</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14].map(
                      (item) => (
                        <tr>
                          <td>{item + 1}</td>
                          <td>거래처A</td>
                          <td>홍길동</td>
                          <td>김담당</td>
                          <td>010-1234-5678</td>
                          <td>admin1234@gmail.com</td>
                          <td className='t-left'></td>
                        </tr>
                      ),
                    )}
                  </tbody>
                </table>
              </div>

              <PaginationPublish />
            </>
          )}
        </section>
      </div>
    </>
  );
};

export default WorksiteManagePublish2;
