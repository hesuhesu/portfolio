import React from 'react';
import MainPublish1 from '../MainPublish1';
import InputBtnGroupPublish from '../../../common/components/input/InputBtnGroupPublish';

const MainPopupPublish7 = () => {
  return (
    <>
      <div
        className='popup_wrap ver3'
        style={{
          position: 'absolute',
          left: '25%',
          bottom: '32%',
          width: '410px',
        }}
      >
        <header className='popup_header'>
          <div className='input_btn_group popup_input_group pr-60px'>
            <input
              type='text'
              className='my_input'
              placeholder='검색할 증상을 입력해주세요.'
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
          <div className='popup-scroll-container h-220px'>
            <div className='grid-container2'>
              <button className='item active'>
                <div className='body'>외상</div>
              </button>
              <button className='item'>
                <div>두통</div>
              </button>
              <button className='item'>
                <div>호흡기</div>
              </button>
              <button className='item'>
                <div>소화기</div>
              </button>
              <button className='item'>
                <div className='body'>피부과</div>
              </button>
              <button className='item'>
                <div>안과</div>
              </button>
              <button className='item'>
                <div className='body'>근골격계</div>
              </button>
              <button className='item'>
                <div>이비인후</div>
              </button>
              <button className='item'>
                <div>비뇨생식</div>
              </button>
              <button className='item'>
                <div className='tooth'>구강치아</div>
              </button>
              <button className='item'>
                <div>순환기</div>
              </button>
              <button className='item'>
                <div>신경계</div>
              </button>
              <button className='item'>
                <div>감염병</div>
              </button>
              <button className='item'>
                <div>내분비</div>
              </button>
              <button className='item'>
                <div>정신건강</div>
              </button>
              <button className='item'>
                <div>기타</div>
              </button>
            </div>
          </div>
        </main>
      </div>
      <MainPublish1 />
    </>
  );
};

export default MainPopupPublish7;
