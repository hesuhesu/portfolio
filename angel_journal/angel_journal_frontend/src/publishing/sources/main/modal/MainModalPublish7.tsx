import React, { useRef, useState } from 'react';
import MainPublish1 from '../MainPublish1';
import ReusableModalPublish, {
  ModalHeader,
} from '../../../common/components/modal/ResuableModalPublish';

const MainModalPublish7 = () => {
  const [isModalOpen, setIsModalOpen] = useState(true);

  const handleOpenModal = () => setIsModalOpen(true);
  const handleCloseModal = () => setIsModalOpen(false);

  //부위 세부 선택 팝업
  const [isPartPopupOpen1, setIsPartPopupOpen1] = useState(false);
  const [isPartPopupOpen2, setIsPartPopupOpen2] = useState(false);
  const [isPartPopupOpen3, setIsPartPopupOpen3] = useState(false);
  const [isPartPopupOpen4, setIsPartPopupOpen4] = useState(false);
  const [isPartPopupOpen5, setIsPartPopupOpen5] = useState(false);

  const handlePartButtonClick1 = () => {
    setIsPartPopupOpen1(true);
  };
  const handleClosePartPopup1 = () => {
    setIsPartPopupOpen1(false);
  };
  const handlePartButtonClick2 = () => {
    setIsPartPopupOpen2(true);
  };
  const handleClosePartPopup2 = () => {
    setIsPartPopupOpen2(false);
  };
  const handlePartButtonClick3 = () => {
    setIsPartPopupOpen3(true);
  };
  const handleClosePartPopup3 = () => {
    setIsPartPopupOpen3(false);
  };
  const handlePartButtonClick4 = () => {
    setIsPartPopupOpen4(true);
  };
  const handleClosePartPopup4 = () => {
    setIsPartPopupOpen4(false);
  };
  const handlePartButtonClick5 = () => {
    setIsPartPopupOpen5(true);
  };
  const handleClosePartPopup5 = () => {
    setIsPartPopupOpen5(false);
  };

  //부위 다중 선택 -> 발가락
  const [selectedToeButtons, setSelectedToeButtons] = useState<string[]>([]);

  const handleToeButtonToggle = (buttonId: string) => {
    setSelectedToeButtons((prev) =>
      prev.includes(buttonId)
        ? prev.filter((id) => id !== buttonId)
        : [...prev, buttonId],
    );
  };

  const isToeButtonActive = selectedToeButtons.length > 0;

  return (
    <>
      <ReusableModalPublish
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        width='1070px'
      >
        <ModalHeader
          title='인체도'
          onClose={handleCloseModal}
          className='humanbody_modal'
        />

        <div className='modal_body'>
          <div className='humanbody_contents_wrap'>
            <button className='selected_btn color1'>선택 완료</button>
            <button className='selected_btn color1'>선택 완료 </button>
            <div className='humanbody_front'>
              <div className='humanbody_front_arrow' />
              <div className='humanbody_front_arrow2' />

              {/* 부위 클릭 시 나오는 팝업 */}
              {/* 발가락 팝업 */}
              {isPartPopupOpen1 && (
                <div className='humanbody_detail_btns_popup_wrap bodypart1'>
                  <header className='humanbody_popup_header'>
                    <h3>발가락</h3>
                    <button
                      className='closed_btn'
                      onClick={handleClosePartPopup1}
                    >
                      <img
                        alt='closed icon'
                        src={`${import.meta.env.VITE_URL_PATH}/assets/icons/humanbody_popup_closed_icon.svg`}
                        className=''
                      />
                    </button>
                  </header>
                  <section className='humanbody_popup_body'>
                    <div className='body_sec_btns_group mb-5px'>
                      <button
                        className={`left ${selectedToeButtons.includes('thumb-left') ? 'active' : ''}`}
                        onClick={() => handleToeButtonToggle('thumb-left')}
                      >
                        좌
                      </button>
                      <p>엄지</p>
                      <button
                        className={`right ${selectedToeButtons.includes('thumb-right') ? 'active' : ''}`}
                        onClick={() => handleToeButtonToggle('thumb-right')}
                      >
                        우
                      </button>
                    </div>
                    <div className='body_sec_btns_group mb-5px'>
                      <button
                        className={`left ${selectedToeButtons.includes('index-left') ? 'active' : ''}`}
                        onClick={() => handleToeButtonToggle('index-left')}
                      >
                        좌
                      </button>
                      <p>검지</p>
                      <button
                        className={`right ${selectedToeButtons.includes('index-right') ? 'active' : ''}`}
                        onClick={() => handleToeButtonToggle('index-right')}
                      >
                        우
                      </button>
                    </div>
                    <div className='body_sec_btns_group mb-5px'>
                      <button
                        className={`left ${selectedToeButtons.includes('middle-left') ? 'active' : ''}`}
                        onClick={() => handleToeButtonToggle('middle-left')}
                      >
                        좌
                      </button>
                      <p>중지</p>
                      <button
                        className={`right ${selectedToeButtons.includes('middle-right') ? 'active' : ''}`}
                        onClick={() => handleToeButtonToggle('middle-right')}
                      >
                        우
                      </button>
                    </div>
                    <div className='body_sec_btns_group mb-5px'>
                      <button
                        className={`left ${selectedToeButtons.includes('ring-left') ? 'active' : ''}`}
                        onClick={() => handleToeButtonToggle('ring-left')}
                      >
                        좌
                      </button>
                      <p>약지</p>
                      <button
                        className={`right ${selectedToeButtons.includes('ring-right') ? 'active' : ''}`}
                        onClick={() => handleToeButtonToggle('ring-right')}
                      >
                        우
                      </button>
                    </div>
                    <div className='body_sec_btns_group'>
                      <button
                        className={`left ${selectedToeButtons.includes('pinky-left') ? 'active' : ''}`}
                        onClick={() => handleToeButtonToggle('pinky-left')}
                      >
                        좌
                      </button>
                      <p>새끼</p>
                      <button
                        className={`right ${selectedToeButtons.includes('pinky-right') ? 'active' : ''}`}
                        onClick={() => handleToeButtonToggle('pinky-right')}
                      >
                        우
                      </button>
                    </div>
                  </section>
                </div>
              )}

              {/* 발톱 팝업 */}
              {isPartPopupOpen2 && (
                <div className='humanbody_detail_btns_popup_wrap bodypart2'>
                  <header className='humanbody_popup_header'>
                    <h3>발톱</h3>
                    <button
                      className='closed_btn'
                      onClick={handleClosePartPopup2}
                    >
                      <img
                        alt='closed icon'
                        src={`${import.meta.env.VITE_URL_PATH}/assets/icons/humanbody_popup_closed_icon.svg`}
                        className=''
                      />
                    </button>
                  </header>
                  <section className='humanbody_popup_body'>
                    <div className='body_sec_btns_group mb-5px'>
                      <button className='left'>좌</button>
                      <p>엄지</p>
                      <button className='right'>우</button>
                    </div>
                    <div className='body_sec_btns_group mb-5px'>
                      <button className='left'>좌</button>
                      <p>검지</p>
                      <button className='right'>우</button>
                    </div>
                    <div className='body_sec_btns_group mb-5px'>
                      <button className='left'>좌</button>
                      <p>중지</p>
                      <button className='right'>우</button>
                    </div>
                    <div className='body_sec_btns_group mb-5px'>
                      <button className='left'>좌</button>
                      <p>약지</p>
                      <button className='right'>우</button>
                    </div>
                    <div className='body_sec_btns_group'>
                      <button className='left'>좌</button>
                      <p>새끼</p>
                      <button className='right'>우</button>
                    </div>
                  </section>
                </div>
              )}

              {/* 얼굴 팝업 */}
              {isPartPopupOpen3 && (
                <div className='humanbody_detail_btns_popup_wrap bodypart3'>
                  <header className='humanbody_popup_header'>
                    <h3>얼굴</h3>
                    <button
                      className='closed_btn'
                      onClick={handleClosePartPopup3}
                    >
                      <img
                        alt='closed icon'
                        src={`${import.meta.env.VITE_URL_PATH}/assets/icons/humanbody_popup_closed_icon.svg`}
                        className=''
                      />
                    </button>
                  </header>
                  <section className='humanbody_popup_body'>
                    <div className='flex_row g-6px'>
                      <div className='left_wrap flex_col'>
                        <button className='humanbody_face_btn mb-5px'>
                          이마
                        </button>
                        <button className='humanbody_face_btn mb-5px'>
                          코
                        </button>
                        <button className='humanbody_face_btn mb-5px'>
                          입술
                        </button>
                        <button className='humanbody_face_btn mb-5px'>
                          입
                        </button>
                        <button className='humanbody_face_btn'>목</button>
                      </div>
                      <div className='right_Wrap face_btns_wrap'>
                        <div className='body_sec_btns_group mb-5px'>
                          <button className='left'>좌</button>
                          <p>귀</p>
                          <button className='right'>우</button>
                        </div>
                        <div className='body_sec_btns_group mb-5px'>
                          <button className='left'>좌</button>
                          <p>눈썹</p>
                          <button className='right'>우</button>
                        </div>
                        <div className='body_sec_btns_group mb-5px'>
                          <button className='left'>좌</button>
                          <p>눈</p>
                          <button className='right'>우</button>
                        </div>
                        <div className='body_sec_btns_group mb-5px'>
                          <button className='left'>좌</button>
                          <p>뺨</p>
                          <button className='right active'>우</button>
                        </div>
                        <div className='flex_row_between g-5px'>
                          <button className='humanbody_face_btn'>인중</button>
                          <button className='humanbody_face_btn'>턱</button>
                        </div>
                      </div>
                    </div>
                  </section>
                </div>
              )}

              {/* 손가락 팝업 */}
              {isPartPopupOpen4 && (
                <div className='humanbody_detail_btns_popup_wrap bodypart4'>
                  <header className='humanbody_popup_header'>
                    <h3>손가락</h3>
                    <button
                      className='closed_btn'
                      onClick={handleClosePartPopup4}
                    >
                      <img
                        alt='closed icon'
                        src={`${import.meta.env.VITE_URL_PATH}/assets/icons/humanbody_popup_closed_icon.svg`}
                        className=''
                      />
                    </button>
                  </header>
                  <section className='humanbody_popup_body'>
                    <div className='body_sec_btns_group mb-5px'>
                      <button className='left'>좌</button>
                      <p>엄지</p>
                      <button className='right'>우</button>
                    </div>
                    <div className='body_sec_btns_group mb-5px'>
                      <button className='left'>좌</button>
                      <p>검지</p>
                      <button className='right'>우</button>
                    </div>
                    <div className='body_sec_btns_group mb-5px'>
                      <button className='left'>좌</button>
                      <p>중지</p>
                      <button className='right'>우</button>
                    </div>
                    <div className='body_sec_btns_group mb-5px'>
                      <button className='left'>좌</button>
                      <p>약지</p>
                      <button className='right'>우</button>
                    </div>
                    <div className='body_sec_btns_group'>
                      <button className='left'>좌</button>
                      <p>새끼</p>
                      <button className='right'>우</button>
                    </div>
                  </section>
                </div>
              )}

              {/* 손톱 팝업 */}
              {isPartPopupOpen5 && (
                <div className='humanbody_detail_btns_popup_wrap bodypart5'>
                  <header className='humanbody_popup_header'>
                    <h3>손톱</h3>
                    <button
                      className='closed_btn'
                      onClick={handleClosePartPopup5}
                    >
                      <img
                        alt='closed icon'
                        src={`${import.meta.env.VITE_URL_PATH}/assets/icons/humanbody_popup_closed_icon.svg`}
                        className=''
                      />
                    </button>
                  </header>
                  <section className='humanbody_popup_body'>
                    <div className='body_sec_btns_group mb-5px'>
                      <button className='left'>좌</button>
                      <p>엄지</p>
                      <button className='right'>우</button>
                    </div>
                    <div className='body_sec_btns_group mb-5px'>
                      <button className='left'>좌</button>
                      <p>검지</p>
                      <button className='right'>우</button>
                    </div>
                    <div className='body_sec_btns_group mb-5px'>
                      <button className='left'>좌</button>
                      <p>중지</p>
                      <button className='right'>우</button>
                    </div>
                    <div className='body_sec_btns_group mb-5px'>
                      <button className='left'>좌</button>
                      <p>약지</p>
                      <button className='right'>우</button>
                    </div>
                    <div className='body_sec_btns_group'>
                      <button className='left'>좌</button>
                      <p>새끼</p>
                      <button className='right'>우</button>
                    </div>
                  </section>
                </div>
              )}

              <button className='front f-h1'>
                <div className='circle' />
                <span>두부전면</span>
              </button>
              <div onClick={handlePartButtonClick3}>
                <div className='face_area' />
                <button className='front f-h2'>
                  <div className='circle' />
                  <span>이마</span>
                </button>
                <button className='front f-h3'>
                  <div className='circle' />
                  <span>눈썹</span>
                </button>
                <button className='front f-h4'>
                  <div className='circle' />
                  <span>귀</span>
                </button>
                <button className='front f-h5'>
                  <div className='circle' />
                  <span>눈</span>
                </button>
                <button className='front f-h6'>
                  <div className='circle' />
                  <span>코</span>
                </button>
                <button className='front f-h7 active '>
                  <div className='circle' />
                  <span>뺨</span>
                </button>
                <button className='front f-h8'>
                  <div className='circle' />
                  <span>인중</span>
                </button>
                <button className='front f-h9'>
                  <div className='circle' />
                  <span>입</span>
                </button>
                <button className='front f-h10'>
                  <div className='circle' />
                  <span>입술</span>
                </button>
                <button className='front f-h11'>
                  <div className='circle' />
                  <span>턱</span>
                </button>
                <button className='front f-h12'>
                  <div className='circle' />
                  <span>목</span>
                </button>
              </div>

              <button className='front f-b1'>
                <div className='circle' />
                <span>쇄골</span>
              </button>
              <button className='front f-b2'>
                <div className='circle' />
                <span>어깨</span>
              </button>
              <button className='front f-b3'>
                <div className='circle' />
                <span>
                  삼각근
                  <br />
                  전면부
                </span>
              </button>
              <button className='front f-b4-1'>
                <div className='circle' />
                <span>액와/우</span>
              </button>
              <button className='front f-b4'>
                <div className='circle' />
                <span>가슴</span>
              </button>
              <button className='front f-b4-2'>
                <div className='circle' />
                <span>액와/좌</span>
              </button>
              <button className='front f-b5'>
                <div className='circle' />
                <span>상완</span>
              </button>
              <button className='front f-b6'>
                <div className='circle' />
                <span>명치</span>
              </button>
              <button className='front f-b7'>
                <div className='circle' />
                <span>상지</span>
              </button>
              <button className='front f-b8'>
                <div className='circle' />
                <span>늑골궁</span>
              </button>
              <button className='front f-b9'>
                <div className='circle' />
                <span>전완</span>
              </button>
              <button className='front f-b10'>
                <div className='circle' />
                <span>우상복부</span>
              </button>
              <button className='front f-b11'>
                <div className='circle' />
                <span>좌상복부</span>
              </button>
              <button className='front f-b12'>
                <div className='circle' />
                <span>복부</span>
              </button>
              <button className='front f-b13'>
                <div className='circle' />
                <span>우하복부</span>
              </button>
              <button className='front f-b14'>
                <div className='circle' />
                <span>좌하복부</span>
              </button>
              <button className='front f-b15'>
                <div className='circle' />
                <span>손목/우</span>
              </button>
              <button className='front f-b16'>
                <div className='circle' />
                <span>골반</span>
              </button>
              <button className='front f-b17'>
                <div className='circle' />
                <span>손목/좌</span>
              </button>
              <button className='front f-b18'>
                <div className='circle' />
                <span>손바닥/우</span>
              </button>
              <button className='front f-b19'>
                <div className='circle' />
                <span>생식기</span>
              </button>
              <div onClick={handlePartButtonClick4}>
                <div className='finger_area' />
                <button className='front f-b20'>
                  <div className='circle' />
                  <span>손가락</span>
                </button>
              </div>

              <button className='front f-b21' onClick={handlePartButtonClick5}>
                <div className='circle' />
                <span>손톱</span>
              </button>

              <button className='front f-l1'>
                <div className='circle' />
                <span>대퇴부</span>
              </button>
              <button className='front f-l2'>
                <div className='circle' />
                <span>무릎</span>
              </button>
              <button className='front f-l3'>
                <div className='circle' />
                <span>하지</span>
              </button>
              <button className='front f-l4'>
                <div className='circle' />
                <span>발등/우</span>
              </button>
              <button className='front f-l5'>
                <div className='circle' />
                <span>발등/좌</span>
              </button>
              <button
                className={`front f-l6 ${isToeButtonActive ? 'active' : ''}`}
                onClick={handlePartButtonClick1}
              >
                <div className='circle' />
                <span>발가락</span>
              </button>
              <button className='front f-l7' onClick={handlePartButtonClick2}>
                <div className='circle' />
                <span>발톱</span>
              </button>
            </div>

            {/* 몸통 후면 */}
            <div className='humanbody_back'>
              <div className='humanbody_back_arrow' />
              <button className='back b-1'>
                <div className='circle' />
                <span>두개관</span>
              </button>
              <button className='back b-2'>
                <div className='circle' />
                <span>두부후면</span>
              </button>
              <button className='back b-3'>
                <div className='circle' />
                <span>뒷목</span>
              </button>
              <button className='back b-4'>
                <div className='circle' />
                <span>
                  삼각근
                  <br />
                  후면부
                </span>
              </button>
              <button className='back b-5'>
                <div className='circle' />
                <span>등</span>
              </button>
              <button className='back b-6'>
                <div className='circle' />
                <span>팔꿈치</span>
              </button>
              <button className='back b-7'>
                <div className='circle' />
                <span>허리</span>
              </button>
              <button className='back b-8'>
                <div className='circle' />
                <span>엉덩이</span>
              </button>
              <button className='back b-9'>
                <div className='circle' />
                <span>손등</span>
              </button>
              <button className='back b-10'>
                <div className='circle' />
                <span>대퇴튀</span>
              </button>
              <button className='back b-11'>
                <div className='circle' />
                <span>하지</span>
              </button>
              <button className='back b-12'>
                <div className='circle' />
                <span>오금</span>
              </button>
              <button className='back b-13'>
                <div className='circle' />
                <span>종아리</span>
              </button>
              <button className='back b-14'>
                <div className='circle' />
                <span>복숭아뼈</span>
              </button>
              <button className='back b-15'>
                <div className='circle' />
                <span>발꿈치</span>
              </button>
              <button className='back b-16'>
                <div className='circle' />
                <span>발바닥</span>
              </button>
            </div>
          </div>
        </div>
      </ReusableModalPublish>
      <MainPublish1 />
    </>
  );
};

export default MainModalPublish7;
