import { useState } from 'react';
import TotalBtnPublish from '../../../common/components/button/TotalBtnPublish';
import CustomSelectPublish from '../../../common/components/selectbox/CustomSelectPublish';

const MoWorksiteManagePublish2 = () => {
  const [activeTab, setActiveTab] = useState<'tab1' | 'tab2' | 'tab3'>('tab1');

  const handleTabClick = (tab: 'tab1' | 'tab2' | 'tab3') => {
    setActiveTab(tab);
  };

  return (
    <>
      <section className='mo_filter_sec mb-14px'>
        <div className='tab_wrap  mb-14px'>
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
              className='mb-14px'
            />
            <div className='flex_row_center g-10px'>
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
              <div className='sc_input_wrap w-auto flex-1'>
                <input
                  type='text'
                  className='my_input search_input'
                  placeholder='이름/연락처'
                />
                <button className='search-btn-icon' />
              </div>
            </div>
          </>
        )}
        {activeTab === 'tab3' && (
          <>
            <div className='sc_input_wrap'>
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
      <p className='divider mb-14px' />
      <section className='main_contents_sec'>
        {activeTab === 'tab1' && (
          <>
            <h3 className='title'>기본 정보</h3>
            <ul className='my_list_wrap uld mb-16px'>
              <li>
                <div className='detail_wrap'>
                  <p>현장명</p>
                  <span>현장명 현장명 현장명</span>
                </div>
              </li>
              <li>
                <div className='detail_wrap'>
                  <p>현장코드</p>
                  <div className='li_top_contents'>
                    <p className='flex_row_center_wrap'>
                      <span className='f-16px'>CO_251013001</span>
                      <span className='f-16px'>2025.11.04</span>
                    </p>
                  </div>
                </div>
              </li>
              <li>
                <div className='detail_wrap'>
                  <p>대표 관리자</p>
                  <span>홍길동1, 홍길동2, 홍길동3</span>
                </div>
              </li>
              <li>
                <div className='detail_wrap'>
                  <p>주소</p>
                  <span className='lh-140'>
                    서울 금천구 가산디지털1로 168
                    <br />
                    우림라이온스 C동 1509호
                  </span>
                </div>
              </li>
              <li>
                <div className='detail_wrap'>
                  <p>비고</p>
                  <span>참고사항</span>
                </div>
              </li>
            </ul>

            <div className='flex_end g-8px'>
              <TotalBtnPublish btnText='비활성화' className='grey2' />
              <TotalBtnPublish btnText='수정' className='grey1' />
            </div>
          </>
        )}

        {activeTab === 'tab2' && (
          <>
            <div className='flex_row_between_center mb-14px'>
              <div className='flex_row_center g-8px'>
                <TotalBtnPublish btnText='거절' className='red' />
                <TotalBtnPublish btnText='수락' className='color1' />
              </div>
              <TotalBtnPublish btnText='팀 관리' className='color3' />
            </div>

            <h3 className='title'>
              멤버 목록<span className='point'>12</span>건
            </h3>

            <ul className='my_list_wrap uld'>
              <li>
                <div className='li_top_contents mb-5px'>
                  <p className='flex_row_center'>
                    <span>
                      <input type='checkbox' className='my_checkbox' />
                    </span>
                    <span>1</span>
                    <span>홍길동</span>
                    <span>대표 관리자</span>
                    <span className='m-0 status b'>대기</span>
                  </p>
                </div>
                <div className='li_bottom_contents'>
                  <p className='flex_row_center g-10px'>
                    <span>자재</span>
                    <span>관리자소속</span>
                    <span>010-1234-5678</span>
                  </p>
                </div>
              </li>
              {Array.from({ length: 16 }, (_, i) => (
                <li>
                  <div className='li_top_contents mb-5px'>
                    <p className='flex_row_center'>
                      <span>
                        <input type='checkbox' className='my_checkbox' />
                      </span>
                      <span>{i + 2}</span>
                      <span>홍길동</span>
                      <span>대표 관리자</span>
                      <span className='m-0 status a'>승인</span>
                    </p>
                  </div>
                  <div className='li_bottom_contents'>
                    <p className='flex_row_center g-10px'>
                      <span>자재</span>
                      <span>관리자소속</span>
                      <span>010-1234-5678</span>
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </>
        )}

        {activeTab === 'tab3' && (
          <>
            <h3 className='title'>
              거래처 목록<span className='point'>12</span>건
            </h3>

            <ul className='my_list_wrap uld'>
              {Array.from({ length: 16 }, (_, i) => (
                <li>
                  <div className='li_top_contents mb-10px g-10px'>
                    <p className='flex_row_center'>
                      <span>{i + 1}</span>
                      <span>거래처AAAA</span>
                      <span>홍길동</span>
                    </p>
                    <p className='flex_row_center'>
                      <span>
                        <b>담당자</b>김담당
                      </span>
                      <span>010-1234-5678</span>
                    </p>
                  </div>
                  <div className='li_bottom_contents'>
                    <p className='mb-10px'>
                      <span>admin1234@gmail.com</span>
                    </p>
                    <p className='long_text'>
                      비고내용
                      비고내용비고내용비고내용비고내용비고내용비고내용비고내용비고내용비고내용비고내용비고내용
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </>
        )}
      </section>
    </>
  );
};

export default MoWorksiteManagePublish2;
