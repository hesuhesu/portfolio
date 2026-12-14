import React from 'react';
import BasicDataPublish4 from '../BasicDataPublish4';

const BasicDataPopupPublish1 = () => {
  return (
    <>
      {/* 기본자료 - 맞춤처방관리 팝업 */}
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
              placeholder='증상을 입력해주세요.'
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

      <div
        className='tooltip_wrap tail_top'
        style={{ position: 'absolute', left: '25%', bottom: '25%' }}
      >
        <p className='t-center f-400'>셀을 선택하면 내용을 수정할 수 있어요.</p>
      </div>
      <BasicDataPublish4 />
    </>
  );
};

export default BasicDataPopupPublish1;
