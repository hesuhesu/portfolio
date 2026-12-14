import React from 'react';
import MainPublish1 from '../MainPublish1';

const MainPopupPublish8 = () => {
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
          <button className='popup_header_back'>뒤로</button>
          <button className='popup_closed'>
            <img
              alt='closed icon'
              src={`${import.meta.env.VITE_URL_PATH}/assets/icons/popup_closed-icon2.svg`}
              className=''
            />
          </button>
        </header>
        <main className='popup_body'>
          <div className='bg_wwrap mt-20px'>
            <div className='popup_input_group'>
              <input
                type='text'
                className='my_input'
                placeholder='다중선택 또는 직접 입력해주세요.'
              />
            </div>
            <button className='color1 multiple_btn'>다중선택 완료</button>
            <div className='checkbox_sec_grid'>
              <div className='checkbox_group '>
                <input type='checkbox' className='my_checkbox' id='op1' />
                <label htmlFor='op1' className='popup_check_label'>
                  찰과상
                </label>
              </div>
              <div className='checkbox_group'>
                <input type='checkbox' className='my_checkbox' id='op2' />
                <label htmlFor='op2' className='popup_check_label'>
                  좌상
                </label>
              </div>
              <div className='checkbox_group'>
                <input type='checkbox' className='my_checkbox' id='op3' />
                <label htmlFor='op3' className='popup_check_label'>
                  자상
                </label>
              </div>
              <div className='checkbox_group'>
                <input type='checkbox' className='my_checkbox' id='op4' />
                <label htmlFor='op4' className='popup_check_label'>
                  동상
                </label>
              </div>
              <div className='checkbox_group'>
                <input type='checkbox' className='my_checkbox' id='op5' />
                <label htmlFor='op5' className='popup_check_label'>
                  열상
                </label>
              </div>
              <div className='checkbox_group'>
                <input type='checkbox' className='my_checkbox' id='op6' />
                <label htmlFor='op6' className='popup_check_label'>
                  화상
                </label>
              </div>
              <div className='checkbox_group'>
                <input type='checkbox' className='my_checkbox' id='op7' />
                <label htmlFor='op7' className='popup_check_label'>
                  절상
                </label>
              </div>
              <div className='checkbox_group'>
                <input type='checkbox' className='my_checkbox' id='op8' />
                <label htmlFor='op8' className='popup_check_label'>
                  절단상
                </label>
              </div>
            </div>
          </div>
        </main>
      </div>

      <div
        className='popup_wrap ver3'
        style={{
          position: 'absolute',
          left: 'calc(25% + 425px)',
          bottom: '32%',
          width: '410px',
        }}
      >
        <header className='popup_header'>
          <button className='popup_header_back'>뒤로</button>
          <button className='popup_closed'>
            <img
              alt='closed icon'
              src={`${import.meta.env.VITE_URL_PATH}/assets/icons/popup_closed-icon2.svg`}
              className=''
            />
          </button>
        </header>
        <main className='popup_body'>
          <div className='bg_wwrap mt-20px'>
            <div className='popup_textarea_wrap mb-15px'>
              <textarea
                className='my_textarea popup_textarea'
                placeholder='다중선택 또는 직접 입력해주세요.'
              />
              <div className='text_count_wrap'>
                <span className='text_count'>0/1000</span>
              </div>
            </div>

            <button className='color1 multiple_btn'>다중선택 완료</button>
            <div className='checkbox_sec_grid'>
              <div className='checkbox_group '>
                <input type='checkbox' className='my_checkbox' id='op1' />
                <label htmlFor='op1' className='popup_check_label'>
                  찰과상
                </label>
              </div>
              <div className='checkbox_group'>
                <input type='checkbox' className='my_checkbox' id='op2' />
                <label htmlFor='op2' className='popup_check_label'>
                  좌상
                </label>
              </div>
              <div className='checkbox_group'>
                <input type='checkbox' className='my_checkbox' id='op3' />
                <label htmlFor='op3' className='popup_check_label'>
                  자상
                </label>
              </div>
              <div className='checkbox_group'>
                <input type='checkbox' className='my_checkbox' id='op4' />
                <label htmlFor='op4' className='popup_check_label'>
                  동상
                </label>
              </div>
              <div className='checkbox_group'>
                <input type='checkbox' className='my_checkbox' id='op5' />
                <label htmlFor='op5' className='popup_check_label'>
                  열상
                </label>
              </div>
              <div className='checkbox_group'>
                <input type='checkbox' className='my_checkbox' id='op6' />
                <label htmlFor='op6' className='popup_check_label'>
                  화상
                </label>
              </div>
              <div className='checkbox_group'>
                <input type='checkbox' className='my_checkbox' id='op7' />
                <label htmlFor='op7' className='popup_check_label'>
                  절상
                </label>
              </div>
              <div className='checkbox_group'>
                <input type='checkbox' className='my_checkbox' id='op8' />
                <label htmlFor='op8' className='popup_check_label'>
                  절단상
                </label>
              </div>
            </div>
          </div>
        </main>
      </div>
      <MainPublish1 />
    </>
  );
};

export default MainPopupPublish8;
