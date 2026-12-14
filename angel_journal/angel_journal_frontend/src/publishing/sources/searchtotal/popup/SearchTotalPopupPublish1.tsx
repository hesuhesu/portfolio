import React from 'react';
import SearchTotalPublish5 from '../SearchTotalPublish5';
import TotalBtnPublish from '../../../common/components/button/TotalBtnPublish';
import PageLocalNavPublish from '../../../common/components/navigation/PageLocalNavPublish';
import SelectBoxPublish from '../../../common/components/selectbox/SelectBoxPublish';
import SingleDatepicker from '../../../../common/components/datepicker/SingleDatepicker';

const SearchTotalPopupPublish1 = () => {
  return (
    <>
      <div
        className='popup_wrap ver3'
        style={{
          position: 'absolute',
          left: '8%',
          bottom: '37%',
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

      <div
        className='popup_wrap ver3'
        style={{
          position: 'absolute',
          left: '8%',
          bottom: 'calc(39% - 330px)',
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

      {/*  */}
      <div className='common_page_wrap2'>
        <PageLocalNavPublish menu1='검색/집계' menu2='질환(병명)별 집계' />
        <section className='filter_wrap'>
          <div className='filter_contents line'>
            <span className='filter_text'>대상</span>
            <SelectBoxPublish className='filter_select w-150px' />
          </div>
          <div className='filter_contents line'>
            <span className='filter_text'>성별</span>
            <div className='radio_wrap'>
              <div className='radio_group'>
                <input type='radio' id='op1' name='options1' />
                <label htmlFor='op1'>사용</label>
              </div>
              <div className='radio_group'>
                <input type='radio' id='op2' name='options1' />
                <label htmlFor='op2'>미사용</label>
              </div>
            </div>
          </div>
          <div className='filter_contents line'>
            <span className='filter_text'>기간</span>
            <SelectBoxPublish className='filter_select w-120px mr-10px' />
            <SelectBoxPublish className='filter_select w-120px mr-10px' />
            <SelectBoxPublish className='filter_select w-120px mr-10px' />
            <div className='input_btn_group g-5px'>
              <div className='flex_row'>
                <div className='input_date_group'>
                  <span className='date_icon' />
                  <SingleDatepicker
                    className='my_input w-150px h-44px custom-input-form'
                    placeholder='날짜 선택'
                    // value={form.watch('startDate')}
                    // onChange={(date) => form.setValue('startDate', date)}
                  />
                </div>
              </div>
              <span className=''>-</span>
              <div className='flex_row'>
                <div className='input_date_group'>
                  <span className='date_icon' />
                  <SingleDatepicker
                    className='my_input w-150px h-44px custom-input-form'
                    placeholder='날짜 선택'
                    // value={form.watch('endDate')}
                    // onChange={(date) => form.setValue('endDate', date)}
                  />
                </div>
              </div>
            </div>
          </div>
          <div className='filter_contents'>
            <span className='filter_text'>계통 및 병명</span>
            {/* <SelectBoxPublish className='filter_select w-150px' /> */}
            <button className='health_select_btn'>
              <span>외상</span>
            </button>
            <div className='me-20px'>
              <span className='add_text'>
                찰과상
                <button className='delete_icon' />
              </span>
              <span className='add_text'>
                자상
                <button className='delete_icon' />
              </span>
              <span className='add_text'>
                절단상
                <button className='delete_icon' />
              </span>
              <span className='add_text'>
                보건지도
                <button className='delete_icon' />
              </span>
            </div>
            <TotalBtnPublish
              btnText='검색'
              className='color2 w-70px filter_btn'
            />
          </div>
        </section>
        <section className='page_contents_wrap'></section>
      </div>
    </>
  );
};

export default SearchTotalPopupPublish1;
