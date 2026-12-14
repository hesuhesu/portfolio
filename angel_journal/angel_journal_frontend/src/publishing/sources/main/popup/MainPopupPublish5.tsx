import React from 'react';
import MainPublish1 from '../MainPublish1';
import InputBtnGroupPublish from '../../../common/components/input/InputBtnGroupPublish';

const MainPopupPublish5 = () => {
  return (
    <>
      <div
        className='popup_wrap ver3'
        style={{
          position: 'absolute',
          left: '25%',
          bottom: '32%',
          width: '439px',
        }}
      >
        <header className='popup_header'>
          <div className='input_btn_group popup_input_group pr-53px'>
            <input
              type='text'
              className='my_input'
              placeholder='이름을 입력해주세요.'
            />
            <button className='input_btn color2'>검색</button>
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
          <div className='popup-scroll-container'>
            <div className='grid-layout'>
              <div className='column'>
                {[0, 1, 2, 3, 4, 5].map((item) => (
                  <button className='content'>1-바이오식품과1</button>
                ))}
              </div>

              <div className='column'>
                <button className='content active'>2-바이오식품과1</button>
                <button className='content'>2-바이오식품과2</button>
                <button className='content'>2-바이오식품과3</button>
              </div>

              <div className='column'>
                <button className='content t-center'>교원</button>
                <button className='content t-center'>직원</button>
              </div>
            </div>
          </div>
        </main>
      </div>
      <MainPublish1 />
    </>
  );
};

export default MainPopupPublish5;
