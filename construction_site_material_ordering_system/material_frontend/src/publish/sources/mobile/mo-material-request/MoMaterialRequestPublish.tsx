import { useEffect, useState } from 'react';
import MoMaterialReqFilterPublish1 from './filter/MoMaterialReqFilterPublish1';
import MoMaterialReqFilterPublish2 from './filter/MoMaterialReqFilterPublish2';
import MoMaterialReqFilterPublish3 from './filter/MoMaterialReqFilterPublish3';

const MoMaterialRequestPublish = () => {
  const [activeTab, setActiveTab] = useState<'tab1' | 'tab2' | 'tab3'>('tab1');

  const handleTabClick = (tab: 'tab1' | 'tab2' | 'tab3') => {
    setActiveTab(tab);
  };

  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // 스크롤 위치가 0이면 최상단, 그 이상이면 스크롤된 상태
      setIsScrolled(window.scrollY > 0);
    };

    // 스크롤 이벤트 리스너 등록
    window.addEventListener('scroll', handleScroll);

    // 컴포넌트 언마운트 시 이벤트 리스너 제거
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const [isMenuActive, setIsMenuActive] = useState(false);
  const toggleMenu = () => {
    setIsMenuActive(!isMenuActive);
  };
  const closeMenu = () => {
    setIsMenuActive(false);
  };

  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [isFilterOpen2, setIsFilterOpen2] = useState(false);
  const [isFilterOpen3, setIsFilterOpen3] = useState(false);

  return (
    <>
      <MoMaterialReqFilterPublish1
        isOpen={isFilterOpen}
        onClose={() => setIsFilterOpen(false)}
      />
      <MoMaterialReqFilterPublish2
        isOpen={isFilterOpen2}
        onClose={() => setIsFilterOpen2(false)}
      />
      <MoMaterialReqFilterPublish3
        isOpen={isFilterOpen3}
        onClose={() => setIsFilterOpen3(false)}
      />

      {/* 모달 오버레이 - 페이지 내용 위에 덮이는 레이어 */}
      {isMenuActive && (
        <div
          className='btn-overlay'
          onClick={closeMenu}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.4)',
            zIndex: 9903, // 높은 z-index로 페이지 내용 위에 표시
          }}
        />
      )}

      {/* 버튼과 메뉴를 오버레이 위에 표시 */}
      <div style={{ position: 'relative', zIndex: 9904 }}>
        <button
          className={`request_btn color1 ${isScrolled ? 'scroll' : ''} ${isMenuActive ? 'active' : ''}`}
          onClick={toggleMenu}
        >
          <span>자재요청</span>
        </button>

        {isMenuActive && (
          <div className='request_btn_act_wrap'>
            <button>지급요청</button>
            <button>구매요청</button>
          </div>
        )}
      </div>

      <section className='mo_filter_sec mb-14px'>
        <div className='tab_wrap mb-14px'>
          <button
            className={`tab-btn ${activeTab === 'tab1' ? 'active' : ''}`}
            onClick={() => handleTabClick('tab1')}
          >
            전체
          </button>
          <button
            className={`tab-btn ${activeTab === 'tab2' ? 'active' : ''}`}
            onClick={() => handleTabClick('tab2')}
          >
            주자재
          </button>
          <button
            className={`tab-btn ${activeTab === 'tab3' ? 'active' : ''}`}
            onClick={() => handleTabClick('tab3')}
          >
            소모자재 및 기타
          </button>
        </div>

        <div className='flex_row_center_wrap g-8px mb-14px'>
          <button
            className='line2 select'
            onClick={() => setIsFilterOpen(true)}
          >
            요청팀
          </button>
          <button
            className='line2 select'
            onClick={() => setIsFilterOpen2(true)}
          >
            상태
          </button>
          <button
            className='line2 filter'
            onClick={() => setIsFilterOpen3(true)}
          >
            필터
          </button>
        </div>
        <article className='bg_grey flex_row_between_center'>
          <span className='mr-12px'>요청자재 합계 금액</span>
          <span className='t-444'>
            <span className='point f-500'>1,300,000</span>원
          </span>
        </article>
      </section>
      <p className='divider mb-14px' />
      <section className='main_contents_sec'>
        {activeTab === 'tab1' && (
          <>
            <h3 className='title'>
              소속현장<span className='point'>12</span>건
            </h3>

            <ul className='my_list_wrap uld'>
              <li>
                <div className='li_top_contents mb-12px g-4px'>
                  <div className='flex_row_between_center'>
                    <p className='flex_row_center'>
                      <span className='f-500'>홍길동</span>
                      <span className='team'>A팀</span>
                    </p>
                    <span className='m-0 status d'>반려</span>
                  </div>
                  <p className='long_text'>
                    PIPE, 파이프STS, SUS, 304, SCH 10S,PIPE, 파이프STS, SUS,
                    304, SCH 10Sㅇㅇㅇ
                  </p>
                </div>
                <div className='li_bottom_contents'>
                  <p className='flex_row_center g-10px'>
                    <span className='date'>2025.10.13</span>
                    <span>2개</span>
                    <span>10,000원</span>
                  </p>
                </div>
              </li>
              <li>
                <div className='li_top_contents mb-12px g-4px'>
                  <div className='flex_row_between_center'>
                    <p className='flex_row_center'>
                      <span className='f-500'>홍길동</span>
                      <span className='team'>A팀</span>
                    </p>
                    <span className='m-0 status a'>요청</span>
                  </div>
                  <p className='long_text'>
                    PIPE, 파이프STS, SUS, 304, SCH 10S,PIPE, 파이프STS, SUS,
                    304, SCH 10Sㅇㅇㅇ
                  </p>
                </div>
                <div className='li_bottom_contents'>
                  <p className='flex_row_center g-10px'>
                    <span className='date'>2025.10.13</span>
                    <span>2개</span>
                    <span>10,000원</span>
                  </p>
                </div>
              </li>
              {Array.from({ length: 16 }, (_, i) => (
                <li>
                  <div className='li_top_contents mb-12px g-4px'>
                    <div className='flex_row_between_center'>
                      <p className='flex_row_center'>
                        <span className='f-500'>홍길동</span>
                        <span className='team'>A팀</span>
                      </p>
                      <span className='m-0 status c'>지급완료</span>
                    </div>
                    <p className='long_text'>
                      PIPE, 파이프STS, SUS, 304, SCH 10S,PIPE, 파이프STS, SUS,
                      304, SCH 10Sㅇㅇㅇ
                    </p>
                  </div>
                  <div className='li_bottom_contents'>
                    <p className='flex_row_center g-10px'>
                      <span className='date'>2025.10.13</span>
                      <span>2개</span>
                      <span>10,000원</span>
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

export default MoMaterialRequestPublish;
