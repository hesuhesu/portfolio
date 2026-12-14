import React, { useState } from 'react';
import MainPublish1 from '../MainPublish1';
import { Accordion } from 'react-bootstrap';
import { Tooltip } from 'react-tooltip';

const MainPopupPublish9 = () => {
  const [activeKey, setActiveKey] = useState<string | null>(null);

  const handleToggle = () => {
    setActiveKey(activeKey === 'expand' ? null : 'expand');
  };

  // const [isTooltipVisible, setIsTooltipVisible] = useState(false);
  return (
    <>
      {/* {isTooltipVisible && (
        <div
          className='tooltip_wrap'
          style={{ position: 'absolute', bottom: '39%', left: '27%' }}
        >
          <p className='t-center'>
            드레싱, 냉찜질, 보건지도, 침상안정, 통증척도
          </p>
        </div> 
      )} */}

      {/* React-tooltip 라이브러리 사용 */}
      {/* 이 툴팁만 요소와 내용이 겹쳐지게 해달라고 하셔서 우선 offset위치를 요소 높이만큼 -로 조절했습니다 */}
      <Tooltip
        id='my-tooltip'
        place='top'
        opacity={1}
        noArrow={true}
        offset={-32}
        className='tooltip_wrap2'
      >
        <p className='t-center'>드레싱, 냉찜질, 보건지도, 침상안정, 통증척도</p>
      </Tooltip>

      <div
        className='popup_wrap ver3'
        style={{
          position: 'absolute',
          left: '25%',
          bottom: '32%',
          width: '347px',
        }}
      >
        <header className='popup_header'>
          <div className='popup_input_group'>
            <input
              type='text'
              className='my_input w-222px'
              placeholder='직접 입력해주세요.'
            />
          </div>

          <button className='popup_closed'>
            <img
              alt='closed icon'
              src={`${import.meta.env.VITE_URL_PATH}/assets/icons/popup_closed-icon2.svg`}
              className=''
            />
          </button>
        </header>
        <main className='popup_body'>
          <div className='popup_contents_container'>
            <div className='flex_row'>
              {/* 처음 보이는 3개 항목 */}
              <div className='grid-container'>
                <button className='item active'>
                  <div className=''>드레싱</div>
                </button>
                <button className='item'>
                  <div>냉찜질</div>
                </button>
                <button className='item'>
                  <div className='edit'>보건지도</div>
                </button>
              </div>

              <button className='accordion_btn' onClick={handleToggle}>
                {activeKey ? (
                  <img
                    alt='closed icon'
                    src={`${import.meta.env.VITE_URL_PATH}/assets/icons/accordion_up.svg`}
                    className=''
                  />
                ) : (
                  <img
                    alt='open icon'
                    src={`${import.meta.env.VITE_URL_PATH}/assets/icons/accordion_down.svg`}
                    className=''
                  />
                )}
              </button>
            </div>

            {/* 아코디언으로 숨겨진 내용 */}
            <Accordion activeKey={activeKey}>
              <Accordion.Item eventKey='expand'>
                <Accordion.Header style={{ display: 'none' }} />
                <Accordion.Body className='p-0'>
                  <div className='grid-container  mt-5px'>
                    <button className='item'>
                      <div className=''>온찜질</div>
                    </button>
                    <button className='item'>
                      <div className='edit'>침상안전</div>
                    </button>
                    <button className='item'>
                      <div className='edit'>통증척도</div>
                    </button>
                    <button className='item'>
                      <div className=''>건강상담</div>
                    </button>
                    <button className='item'>
                      <div className='edit'>V/S측정</div>
                    </button>
                    <button className='item'>
                      <div className=''>병원이송</div>
                    </button>
                  </div>
                </Accordion.Body>
              </Accordion.Item>
            </Accordion>
          </div>

          <div className='popup-scroll-container h-146px mt-4px'>
            <div className='flex_grid_wrap'>
              <button className='item active'>
                <div>드레싱, 냉찜질, 보건지도</div>
              </button>
              <button className='item' data-tooltip-id='my-tooltip'>
                <div>
                  드레싱, 냉찜질, 보건지도, 침상안정, 통증척도, 드레싱, 냉찜질,
                  보건지도, 침상안정, 통증척도
                </div>
              </button>
              <button className='item active'>
                <div>은교산</div>
              </button>
              <button className='item'>
                <div>쌍화탕</div>
              </button>
              <button className='item'>
                <div>은교산</div>
              </button>
              <button className='item'>
                <div>쌍화탕</div>
              </button>
              <button className='item'>
                <div>은교산</div>
              </button>
              <button className='item'>
                <div>쌍화탕</div>
              </button>
              <button className='item'>
                <div>드레싱, 냉찜질, 보건지도</div>
              </button>
              <button className='item'>
                <div>드레싱, 냉찜질</div>
              </button>
            </div>
          </div>
        </main>
      </div>
      <MainPublish1 />
    </>
  );
};

export default MainPopupPublish9;
