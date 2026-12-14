import React from 'react';
import BasicDataPublish4 from '../BasicDataPublish4';

const BasicDataPopupPublish2 = () => {
  return (
    <>
      {/* 기본자료 - 맞춤처방관리 팝업 */}

      <div
        className='popup_wrap ver3'
        style={{
          position: 'absolute',
          right: '20%',
          bottom: '20%',
          width: '410px',
        }}
      >
        <header className='popup_header'>
          <div className='popup_input_group'>
            <input
              type='text'
              className='my_input w-330px'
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
          <div className='popup-scroll-container h-200px'>
            <div className='grid-container grid2'>
              <button className='item active'>
                <div>드레싱</div>
              </button>
              <button className='item'>
                <div>V/S측정</div>
              </button>
              <button className='item'>
                <div>냉찜질</div>
              </button>
              <button className='item'>
                <div>통증척도</div>
              </button>
              <button className='item'>
                <div>온찜질</div>
              </button>
              <button className='item'>
                <div>건강상담</div>
              </button>
              <button className='item'>
                <div className='edit'>보건지도</div>
              </button>
              <button className='item'>
                <div>병원이송</div>
              </button>
              <button className='item'>
                <div className='edit'>침상안정</div>
              </button>
            </div>
          </div>
        </main>
      </div>
      <BasicDataPublish4 />
    </>
  );
};

export default BasicDataPopupPublish2;
