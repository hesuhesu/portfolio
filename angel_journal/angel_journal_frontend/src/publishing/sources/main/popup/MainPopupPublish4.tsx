import React from 'react';
import MainPublish1 from '../MainPublish1';
import TotalBtnPublish from '../../../common/components/button/TotalBtnPublish';

const MainPopupPublish4 = () => {
  return (
    <>
      <div
        className='popup_wrap ver3'
        style={{
          position: 'absolute',
          left: '25%',
          bottom: '32%',
          width: '635px',
        }}
      >
        <header className='popup_header'>
          <div className='flex_row'>
            <h3>사진첨부</h3>
            <div className='wrap_bg_text me-15px mr-12px'>
              <span>
                1학년 1반 20번 <span className='mark1' />
                김동휘 남성
              </span>
            </div>
            <div className='input_date_group'>
              <span className='date_icon' />
              <input
                type='text'
                className='my_input h-34px w-185px'
                placeholder='날짜 선택'
              />
            </div>
          </div>
          <button className='popup_closed'>
            <img
              alt='closed icon'
              src={`${import.meta.env.VITE_URL_PATH}/assets/icons/popup_closed-icon.svg`}
              className=''
            />
          </button>
        </header>
        <main className='popup_body'>
          <div className='file_upload_wrap mt-18px mb-15px'>
            <button className='file_add'>
              <img
                alt='icon'
                src={`${import.meta.env.VITE_URL_PATH}/assets/icons/file_upload_icon.svg`}
                className=''
              />
            </button>
            <span>사진을 첨부해주세요.</span>
          </div>
          <div className='guide_text_wrap'>
            <div className='guide_icon'></div>
            <p className='f-222'>사진은 5개까지 등록이 가능합니다.</p>
          </div>
        </main>
      </div>
      <div
        className='popup_wrap ver3'
        style={{
          position: 'absolute',
          left: '25%',
          bottom: '0',
          width: '635px',
        }}
      >
        <header className='popup_header'>
          <div className='flex_row'>
            <h3>사진첨부</h3>
            <div className='wrap_bg_text me-15px mr-12px'>
              <span>
                1학년 1반 20번 <span className='mark1' />
                김동휘 남성
              </span>
            </div>
            <div className='input_date_group'>
              <span className='date_icon' />
              <div className='my_input h-34px w-185px'>
                <span>
                  <b>25-08-05</b>&nbsp;15:22
                </span>
              </div>
            </div>
          </div>
          <button className='popup_closed'>
            <img
              alt='closed icon'
              src={`${import.meta.env.VITE_URL_PATH}/assets/icons/popup_closed-icon.svg`}
              className=''
            />
          </button>
        </header>
        <main className='popup_body'>
          <div className='photo_list_wrap'>
            <article className='photo active'>
              <button className='img_del'></button>
              <img
                alt='img'
                src={`${import.meta.env.VITE_URL_PATH}/assets/images/photo_file_ex_img2.jpg`}
                className=''
              />
            </article>
            {[0, 1, 2, 3].map((item) => (
              <article className='photo'>
                <button className='img_del'></button>
                <img
                  alt='img'
                  src={`${import.meta.env.VITE_URL_PATH}/assets/images/photo_file_ex_img2.jpg`}
                  className=''
                />
              </article>
            ))}
            <div className='file_upload_wrap mt-18px mb-15px'>
              <button className='file_add'>
                <img
                  alt='icon'
                  src={`${import.meta.env.VITE_URL_PATH}/assets/icons/file_upload_icon.svg`}
                  className=''
                />
              </button>
            </div>
          </div>

          <div className='guide_text_wrap'>
            <div className='guide_icon'></div>
            <p className='f-222'>사진은 5개까지 등록이 가능합니다.</p>
          </div>
          <div className='flex_row_between mt-20px'>
            <TotalBtnPublish
              btnText='크게보기'
              className='line w-92px h-46px'
            />
            <div className='flex_row'>
              <TotalBtnPublish
                btnText='다운로드'
                className='excel w-92px h-46px'
              />
              <TotalBtnPublish
                btnText='수정'
                className='line w-92px h-46px me-5px'
              />
            </div>
          </div>
        </main>
      </div>
      <MainPublish1 />
    </>
  );
};

export default MainPopupPublish4;
