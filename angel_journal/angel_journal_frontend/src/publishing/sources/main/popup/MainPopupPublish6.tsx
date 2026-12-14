import React from 'react';
import MainPublish1 from '../MainPublish1';
import InputBtnGroupPublish from '../../../common/components/input/InputBtnGroupPublish';

const MainPopupPublish6 = () => {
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
          <div className='input_btn_group popup_input_group pr-60px'>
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
            <div className='grid-container'>
              <button className='item active'>
                <div className='mark1'>1. 곽시연.../여</div>
              </button>
              <button className='item'>
                <div className='mark2'>2. 김강민/남</div>
              </button>
              <button className='item'>
                <div className='mark3'>3. 김다연/여</div>
              </button>
              <button className='item'>
                <div>4. 박시은/여</div>
              </button>
              <button className='item'>
                <div>5. 박지현/여</div>
              </button>
              <button className='item'>
                <div>6. 곽시연.../여</div>
              </button>
              <button className='item'>
                <div>7. 김강민/남</div>
              </button>
              <button className='item'>
                <div>8. 김다연/여</div>
              </button>
              <button className='item'>
                <div>9. 박시은/여</div>
              </button>
              <button className='item'>
                <div>10. 박지현/여</div>
              </button>
            </div>
          </div>
        </main>
      </div>
      <MainPublish1 />
    </>
  );
};

export default MainPopupPublish6;
