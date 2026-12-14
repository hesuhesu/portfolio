import { useEffect, useRef, useState } from 'react';
import TypingParagraph from '../../../../common/components/typingText/TypingParagraph';
import useGoToNavigation from '../../../../common/hooks/useGoToNavigation';
import { useModal } from '../../../../common/hooks/useModal';
import { useResetData } from '../../../../common/hooks/useResetData';
import ToLeeModal from '../../../../common/mod/ToLeeModal';
import { prepareExperienceDemoSession } from '../../../../common/experience/prepareExperienceDemoSession';
import { useDeviceType } from '../../../../common/hooks/useDeviceType';
import LoginModal from './mod/LoginModal';

const introLines = [
  '"반장님, 아침에 요청 주신 파이프 두께가 10S에요? 20S에요?"',
  '"어 그거 20S야", "네, 앞으로는 같이 적어 주세요"',
  '',
  '"김 대리, 며칠 전에 홍 반장님이 요청한 자재 시켰어?"',
  '"홍 반장님이요? 요청 못 받았는데요?"',
  '"무슨 소리야, 카톡 확인해 봐!, 아...카톡이 너무 많아서 놓쳤습니다."',
  '',
  '"이 과장, 저 자재는 며칠째 저기 있는 거지? 누가 시킨 거야?"',
  '"이따가 사무실 들어가서 확인해 보겠습니다."',
];

const Main = () => {
  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();
  const { resetData } = useResetData();

  const [isOpen, setIsOpen] = useState(false);
  const sidebarRef = useRef<HTMLDivElement>(null);

  // 화면에 보일 시 애니메이션 처리
  const cardsRef = useRef<HTMLElement[]>([]);
  const [visibleIndexes, setVisibleIndexes] = useState<number[]>([]);

  // 타이핑 state
  const [typingDone, setTypingDone] = useState(false);

  const device = useDeviceType();

  useEffect(() => {
    resetData();
  }, []);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const handleClickOutside = (event: MouseEvent) => {
    if (
      sidebarRef.current &&
      !sidebarRef.current.contains(event.target as Node) &&
      isOpen
    ) {
      setIsOpen(false);
    }
  };

  useEffect(() => {
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const index = cardsRef.current.indexOf(entry.target as HTMLElement);

          if (index === -1) return;

          if (entry.isIntersecting) {
            setVisibleIndexes((prev) =>
              prev.includes(index) ? prev : [...prev, index],
            );
          } else {
            setVisibleIndexes((prev) => prev.filter((i) => i !== index));
          }
        });
      },
      {
        threshold: 0,
      },
    );

    cardsRef.current.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const handleClose = () => {
    setIsOpen(false);
  };

  const handleToLeeModal = () => {
    handleModal({
      isOpen: true,
      title: '이대리에게',
      className: 'm_md',
      contents: <ToLeeModal />,
      type: '',
      depth: 1,
    });
  };

  const handleExperienceSystem = () => {
    prepareExperienceDemoSession();
    goToNavigation(
      device === 'desktop' ? 'experience-dashboard' : 'm/experience-dashboard',
      {},
      true,
    );
  };

  const handleGoToPlatform = (url: string) => {
    // goToNavigation(url, {}, false);
    handleModal({
      isOpen: true,
      className: 'w-360px p-15px',
      title: '이대리 시작하기',
      contents: <LoginModal />,
      type: '',
      depth: 1,
    });
  };

  return (
    <div className='user-select-none'>
      <header className='landing_header'>
        <div className='header_contents_wrap'>
          <h1 className='landing_logo'>
            <a>
              <img
                src={`${import.meta.env.VITE_URL_PATH}/assets/images/landing_logo.svg`}
                alt='관리고수 이대리 beta 로고'
              />
            </a>
          </h1>
          <nav className='landing_menu web'>
            <ul className='landing_menu_list'>
              <li>
                <a onClick={handleToLeeModal}>현장개설 신청</a>
              </li>
              <li onClick={handleExperienceSystem}>
                <a>이대리 체험하기</a>
              </li>
              <li onClick={handleToLeeModal}>
                <a>피드백 남기기</a>
              </li>
            </ul>
          </nav>

          <button
            className='start web'
            onClick={() => handleGoToPlatform('dashboard')}
          >
            시작하기
          </button>

          <button
            className={`hamburger-btn ${isOpen ? 'active' : ''}`}
            onClick={toggleMenu}
            aria-label='메뉴 토글'
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </header>

      {/* 모바일 사이드 메뉴 */}
      <nav className='my_sidemenu landing_sidemenu'>
        <div
          className={`menu-sidebar ${isOpen ? 'open' : ''}`}
          ref={sidebarRef}
        >
          <ul className='menu-list'>
            <li>
              <h1 className='sidebar_logo'>
                <img
                  src={`${import.meta.env.VITE_URL_PATH}/assets/images/landing_logo.svg`}
                  alt='관리고수 이대리 beta 로고'
                />
              </h1>
              <button className='close_btn' onClick={handleClose} />
            </li>
            <li className='' onClick={handleToLeeModal}>
              <a>현장개설 신청</a>
            </li>
            <li className='' onClick={handleExperienceSystem}>
              <a>이대리 체험하기</a>
            </li>
            <li onClick={handleToLeeModal}>
              <a>피드백 남기기</a>
            </li>
          </ul>
          <div className='btn_wrap'>
            <button
              className='start'
              onClick={() => handleGoToPlatform('dashboard')}
            >
              시작하기
            </button>
          </div>
        </div>
      </nav>

      <main className='landing_main'>
        <div className='sec_top'>
          <section className='sec1'>
            <h2>
              자재요청, 종이와 카톡대신
              <br />
              이대리로 한 번에 끝내세요!
            </h2>
            <div className='main_btns_wrap flex_row_center g-8px'>
              <button
                className='main_start'
                onClick={() => handleGoToPlatform('dashboard')}
              >
                무료로 시작하기
              </button>
              <button
                className='main_exp color1'
                onClick={handleExperienceSystem}
              >
                이대리 체험하기
              </button>
            </div>
            <article
              className='sec1_img_wrap'
              style={{
                background: `url('${import.meta.env.VITE_URL_PATH}/assets/images/landing-img1.jpg') no-repeat center`,
              }}
            >
              <p>
                {/* "반장님, 아침에 요청 주신 파이프 두께가 10S에요? 20S에요?"
                <br />
                "어 그거 20S야", "네, 앞으로는 같이 적어 주세요“
                <br />
                <br />
                "김 대리, 며칠 전에 홍 반장님이 요청한 자재 시켰어?"
                <br />
                "홍 반장님이요? 요청 못 받았는데요?"
                <br />
                "무슨 소리야, 카톡 확인해 봐!", "아...카톡이 너무 많아서
                놓쳤습니다."
                <br />
                <br />
                "이 과장, 저 자재는 며칠째 저기 있는 거지? 누가 시킨 거야?“
                <br />
                "이따가 사무실 들어가서 확인해 보겠습니다."
                <br />
                <br /> <br /> 
                <span className='f-18px'>
                    🤔 이거 우리 현장 얘기 인가요?
                    <br />
                    🙅🏻‍♂️ 매일매일 발생하는 문제를 내버려두지 마세요.
                    <br />
                    💰 이 문제들은 인건비로까지 이어지고, 수백, 수천이 깨지는 거
                    우습잖아요.
                    <br />
                    👍🏻 요청이 빨라지면 현장은 진화합니다.
                  </span>
                */}
                <TypingParagraph
                  lines={introLines}
                  speed={7}
                  onComplete={() => setTypingDone(true)}
                />
                {typingDone && (
                  <span className='f-18px fadeInUp-3 inline-block mt-40px'>
                    🤔 이거 우리 현장 얘기 인가요?
                    <br />
                    🙅🏻‍♂️ 매일매일 발생하는 문제를 내버려두지 마세요.
                    <br />
                    💰 이 문제들은 인건비로까지 이어지고, 수백, 수천이 깨지는 거
                    우습잖아요.
                    <br />
                    👍🏻 요청이 빨라지면 현장은 진화합니다.
                  </span>
                )}
              </p>
              <div className='sec1_img'></div>
            </article>
          </section>
          <section className='sec2'>
            <h3>
              요청은 빠르게,
              <br />
              관리는 스마트하게!
            </h3>
            <div className='detail_article_wrap'>
              <div className='left'>
                <article
                  className={`landing_detail opacity-0 ${
                    visibleIndexes.includes(0) ? `fadeInUp-3` : ''
                  }`}
                  ref={(el) => {
                    if (el) cardsRef.current[0] = el;
                  }}
                >
                  <h5>🚀 3단계 로켓 검색</h5>
                  <p>
                    우리 현장만의 로켓검색을 만들어보세요!
                    <br />
                    내역서 기반 3단계 카테고리와 유사어 처리로 단 3번의
                    터치만으로
                    <br />
                    빠르게 요청할 수 있습니다.
                  </p>
                  <div className='detail_img_wrap'>
                    <img
                      alt='3단계 로켓 검색 예시 이미지'
                      src={`${import.meta.env.VITE_URL_PATH}/assets/images/landing_detail-img1.png`}
                    />
                  </div>
                  {/* <p className='mb-0px mt-20px'>
                    내역서를 기반으로 자재 항목별 3개의 카테고리로 등록합니다.
                    <br />
                    현장용어, 유사어 처리기능을 활용하여 로켓검색을
                    만들어보세요!
                  </p> */}
                </article>
                <article
                  className={`landing_detail opacity-0 ${
                    visibleIndexes.includes(1) ? `fadeInUp-3` : ''
                  }`}
                  ref={(el) => {
                    if (el) cardsRef.current[1] = el;
                  }}
                >
                  <h5>🚨 중복 요청은 이제 그만!</h5>
                  <p>
                    바쁜 현장일수록 동일 품목의 중복 요청은 늘 발생합니다.
                    <br />
                    이제 이대리가 중복 의심 항목을 먼저 알려드립니다!
                  </p>
                  <div className='detail_img_wrap'>
                    <img
                      alt='중복 요청 예시 이미지'
                      src={`${import.meta.env.VITE_URL_PATH}/assets/images/landing_detail-img3.png`}
                    />
                  </div>
                </article>
              </div>
              <div className='right'>
                <article
                  className={`landing_detail opacity-0 ${
                    visibleIndexes.includes(2) ? `fadeInUp-3` : ''
                  }`}
                  ref={(el) => {
                    if (el) cardsRef.current[2] = el;
                  }}
                >
                  <h5>📱 모바일에서 더 빠르게!</h5>
                  <p>
                    자재 요청과 처리가 지연될수록 비용은 증가합니다.
                    <br />
                    언제 어디서든 요청부터 현황 관리까지 신속하게 처리하세요!
                  </p>
                  <div className='detail_img_wrap'>
                    <img
                      alt='모바일 친화적 디자인 예시 이미지'
                      src={`${import.meta.env.VITE_URL_PATH}/assets/images/landing_detail-img2.png`}
                    />
                  </div>
                </article>
                <article
                  className={`landing_detail opacity-0 ${
                    visibleIndexes.includes(3) ? `fadeInUp-3` : ''
                  }`}
                  ref={(el) => {
                    if (el) cardsRef.current[3] = el;
                  }}
                >
                  <h5>🤔 지급해야 하는 건가?</h5>
                  <p>
                    확인하느라 시간 낭비, 실수로 지급해 비용 낭비.
                    <br />
                    이제 지급 대상 여부를 구분해 시간과 비용을 아껴보세요!
                  </p>
                  <div className='detail_img_wrap'>
                    <img
                      alt='지급, 미지급 구분 편리 예시 이미지'
                      src={`${import.meta.env.VITE_URL_PATH}/assets/images/landing_detail-img4.png`}
                    />
                  </div>
                </article>
              </div>
            </div>
          </section>
        </div>
        <section className='sec3'>
          <h3>
            현장의 모든 데이터는
            <br />
            안전하게 보호됩니다.
          </h3>
          <div className='sec3_card_wrap'>
            <article className='card1 card-animation'>
              <b>TLS 데이터 암호화</b>
              <p>
                모든 요청 및 관리 데이터는
                <br />
                TLS(Transport Layer Security) 프로토콜을
                <br />
                실시간으로 암호화 전송되어,
                <br />
                외부 노출 없이 안전하게 보호됩니다.
              </p>
            </article>
            <article className='card2 card-animation'>
              <b>SSL 웹서버 인증</b>
              <p>
                SSL 인증서를 적용하여,
                <br />
                사용자와 서버 간 안전한 연결을 통해
                <br />
                신뢰할 수 있는 시스템을 제공합니다.
              </p>
            </article>
          </div>
          <article className='bg_card'>
            <b>팀 스토리</b>
            <p>
              "이대리"는 여전히 종이와 카톡으로 자재를 요청하는 산업 현장의
              문제에서 출발했습니다. 현장의 비효율과 커뮤니케이션 오류를 기술로
              해결하고자 합니다.
              <br />
              자재 요청 관리를 시작으로, 견적·발주·재고 관리의 전 과정을
              디지털화하여 산업 현장의 생산성과 신뢰를 높이고,
              <br />
              관리자가 현장 관리에 더욱 집중할 수 있도록 돕겠습니다.
            </p>
          </article>
          <article className='bg_card'>
            <b>피드백</b>
            <p>
              이번 베타 버전은 여러분과 함께 만들어갑니다. 베타 버전은 무료이며,
              베타 기간 내에 생성된 현장은 공사 종료 시까지 무료로 이용할 수
              있습니다.
              <br />
              에러, 불편함, 개선 제안 등 다양한 피드백을 적극적으로 남겨주시면
              서비스 개선에 직접 반영하겠습니다.
            </p>
          </article>
          <div className='main_btns_wrap flex_row_center g-8px'>
            <button className='main_start' onClick={handleToLeeModal}>
              피드백 남기기
            </button>
            <button
              className='main_exp color1'
              onClick={handleExperienceSystem}
            >
              이대리 체험하기
            </button>
          </div>
        </section>
      </main>
      <footer className='landing_footer'>
        <div className='landing_footer_wrap'>
          <h2>이대리의 자재 요청 관리</h2>
          <p>
            {/* <span>고객센터</span>
            070-1234-5678 */}
            <img
              src={`${import.meta.env.VITE_URL_PATH}/lee-1.svg`}
              alt='logo'
              height={25}
            />
          </p>
          <p>
            <span>이메일</span>
            leegosu153@gmail.com
          </p>
          <span>COPYRIGHT ⓒ ALL RIGHTS 관리고수이대리.CO.LTD.RES</span>
        </div>
      </footer>
    </div>
  );
};

export default Main;
