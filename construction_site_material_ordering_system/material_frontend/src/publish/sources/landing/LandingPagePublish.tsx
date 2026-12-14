import { useEffect, useRef, useState } from 'react';
import ModalBtnPublish from '../../common/components/button/ModalBtnPublish';
import TotalBtnPublish from '../../common/components/button/TotalBtnPublish';
import BasicModalPublish from '../../common/components/modal/BasicModalPublish';
import CommonModalPublish from '../../common/components/modal/CommonModalPublish';

const LandingPagePublish = () => {
  const [isCommonModalOpen, setIsCommonModalOpen] = useState(false);
  const [isCommonModalOpen2, setIsCommonModalOpen2] = useState(false);
  const [isBasicModalOpen, setIsBasicModalOpen] = useState(false);

  const handleOpenCommonModal = () => {
    setIsCommonModalOpen(true);
  };

  const handleCloseCommonModal = () => {
    setIsCommonModalOpen(false);
  };
  const handleOpenCommonModal2 = () => {
    setIsCommonModalOpen2(true);
  };

  const handleCloseCommonModal2 = () => {
    setIsCommonModalOpen2(false);
  };

  const handleConfirmCommonModal = () => {
    setIsCommonModalOpen(false);
    setIsBasicModalOpen(true);
  };

  const handleCloseBasicModal = () => {
    setIsBasicModalOpen(false);
  };

  const [isOpen, setIsOpen] = useState(false);
  const sidebarRef = useRef<HTMLDivElement>(null);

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

  const handleClose = () => {
    setIsOpen(false);
  };

  return (
    <>
      {/* 모바일 모달 */}
      <CommonModalPublish
        title='이대리에게'
        modalClass='m_sm'
        isOpen={isCommonModalOpen2}
        onClose={handleCloseCommonModal2}
        children={
          <>
            <input
              type='text'
              className='my_input mb-12px'
              placeholder='이름을 입력해주세요.'
            />
            <input
              type='text'
              className='my_input mb-12px'
              placeholder='연락처를 입력해주세요.'
            />
            <input
              type='email'
              className='my_input mb-12px'
              placeholder='이메일을 입력해주세요.'
            />
            <div className='my_textarea_wrap'>
              <textarea
                className='my_textarea mod'
                placeholder='현장 개설 신청이나 불편함, 
개선 요청 등 다양한 의견들을 남겨주세요!'
                style={{ minHeight: '180px' }}
              ></textarea>
            </div>
          </>
        }
        footer={
          <div className='flex_end g-6px'>
            <TotalBtnPublish
              btnText='취소'
              className='grey2'
              onClick={handleCloseCommonModal2}
            />
            <TotalBtnPublish
              btnText='확인'
              className='color1'
              onClick={handleConfirmCommonModal}
            />
          </div>
        }
      />

      {/* web 모달 */}
      <CommonModalPublish
        title='이대리에게'
        modalClass='m_md'
        isOpen={isCommonModalOpen}
        onClose={handleCloseCommonModal}
        children={
          <>
            <div className='table_wrap'>
              <table className='my_table col_table modal_table'>
                <colgroup>
                  <col style={{ width: '100px' }} />
                  <col style={{ width: '' }} />
                </colgroup>
                <tbody>
                  <tr>
                    <th>이름</th>
                    <td>
                      <input
                        type='text'
                        className='my_input'
                        placeholder='이름을 입력해주세요.'
                      />
                    </td>
                  </tr>
                  <tr>
                    <th>연락처</th>
                    <td>
                      <input
                        type='text'
                        className='my_input'
                        placeholder='연락처를 입력해주세요.'
                      />
                    </td>
                  </tr>
                  <tr>
                    <th>이메일</th>
                    <td>
                      <input
                        type='email'
                        className='my_input'
                        placeholder='이메일을 입력해주세요.'
                      />
                    </td>
                  </tr>
                  <tr>
                    <th>내용</th>
                    <td>
                      <div className='my_textarea_wrap'>
                        <textarea
                          className='my_textarea mod'
                          placeholder='현장 개설 신청이나 불편함, 
개선 요청 등 다양한 의견들을 남겨주세요!'
                          style={{ minHeight: '288px' }}
                        ></textarea>
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </>
        }
        footer={
          <div className='flex_row_between_center g-10px'>
            <ModalBtnPublish
              btnText='취소'
              className='line'
              onClick={handleCloseCommonModal}
            />
            <ModalBtnPublish
              btnText='확인'
              className='color1'
              onClick={handleConfirmCommonModal}
            />
          </div>
        }
      />

      <BasicModalPublish
        modalText={'이대리에게\n전달이 완료되었습니다.'}
        isOpen={isBasicModalOpen}
        onClose={handleCloseBasicModal}
      />

      <header className='landing_header'>
        <div className='header_contents_wrap'>
          <h1 className='landing_logo'>
            <a href=''>
              <img
                src={`${import.meta.env.VITE_URL_PATH}/assets/images/landing_logo.svg`}
                alt='관리고수 이대리 beta 로고'
              />
            </a>
          </h1>
          <nav className='landing_menu web'>
            <ul className='landing_menu_list'>
              <li>
                <a href=''>현장개설 신청</a>
              </li>
              <li>
                <a href=''>이대리 체험하기</a>
              </li>
              <li>
                <a
                  href=''
                  onClick={(e) => {
                    e.preventDefault();
                    handleOpenCommonModal();
                  }}
                >
                  피드백 남기기
                </a>
              </li>
            </ul>
          </nav>

          <button className='start web'>시작하기</button>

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
            <li className=''>
              <a href=''>현장개설 신청</a>
            </li>
            <li className=''>
              <a href=''>이대리 체험하기</a>
            </li>
            <li className=''>
              <a
                href=''
                onClick={(e) => {
                  e.preventDefault();
                  handleOpenCommonModal2();
                }}
              >
                피드백 남기기
              </a>
            </li>
          </ul>
          <div className='btn_wrap'>
            <button className='start'>시작하기</button>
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
              <button className='main_start'>무료로 시작하기</button>
              <button className='main_exp color1'>이대리 체험하기</button>
            </div>
            <article
              className='sec1_img_wrap'
              style={{
                background: `url('${import.meta.env.VITE_URL_PATH}/assets/images/landing-img1.jpg') no-repeat center`,
              }}
            >
              <p>
                "반장님, 아침에 요청 주신 파이프 두께가 10S에요? 20S에요?"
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
                <article className='landing_detail'>
                  <h5>🚀 3단계 로켓 검색</h5>
                  <p>
                    우리 현장만의 로켓검색을 만들어보세요!
                    <br />
                    내역서 기반 3번 터치로 끝나는 로켓 요청!
                  </p>
                  <div className='detail_img_wrap'>
                    <img
                      alt='3단계 로켓 검색 예시 이미지'
                      src={`${import.meta.env.VITE_URL_PATH}/assets/images/landing_detail-img1.png`}
                    />
                  </div>
                  <p className='mb-0px mt-20px'>
                    내역서를 기반으로 자재 항목별 3개의 카테고리로 등록합니다.
                    <br />
                    현장용어, 유사어 처리기능을 활용하여 로켓검색을
                    만들어보세요!
                  </p>
                </article>
                <article className='landing_detail'>
                  <h5>🚨 중복 요청은 이제 그만</h5>
                  <p>
                    시켰는데 또 시킨거죠? 바쁘면 그럴 수 있어요!
                    <br />
                    이제 의심 항목은 이대리가 바로 알려드립니다.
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
                <article className='landing_detail'>
                  <h5>📱 PC가 없어도, 언제 어디서든</h5>
                  <p>
                    모바일에서 더 빠르게!
                    <br />
                    현장 어디서든 요청과 관리를 즉시 처리하세요!
                  </p>
                  <div className='detail_img_wrap'>
                    <img
                      alt='모바일 친화적 디자인 예시 이미지'
                      src={`${import.meta.env.VITE_URL_PATH}/assets/images/landing_detail-img2.png`}
                    />
                  </div>
                </article>
                <article className='landing_detail'>
                  <h5>🤔 지급해야 하는 건가?</h5>
                  <p>
                    그동안 모르고 막 사주셨죠?
                    <br />
                    이제는 이대리가 구분해서, 돈과 시간을 아껴드립니다.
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
            <article className='card1'>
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
            <article className='card2'>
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
              "이대리"는 여전히 종이와 카톡으로 자재를 요청하는 건설 현장의
              문제에서 출발했습니다. 현장의 비효율과 커뮤니케이션 오류를 기술로
              해결하고자 합니다.
              <br />
              자재 요청 관리를 시작으로, 견적·발주·재고 관리의 전 과정을
              디지털화하여 건설 현장의 생산성과 신뢰를 높이고,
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
            <button className='main_start'>피드백 남기기</button>
            <button className='main_exp color1'>이대리 체험하기</button>
          </div>
        </section>
      </main>
      <footer className='landing_footer'>
        <div className='landing_footer_wrap'>
          <h2>이대리의 자재 요청 관리</h2>
          <p>
            <span>고객센터</span>
            leegosu153@gmail.com
          </p>
          <p>
            <span>이메일</span>
            admin@gmail.com
          </p>
          <span>COPYRIGHT ⓒ ALL RIGHTS 관리고수이대리.CO.LTD.RES</span>
        </div>
      </footer>
    </>
  );
};

export default LandingPagePublish;
