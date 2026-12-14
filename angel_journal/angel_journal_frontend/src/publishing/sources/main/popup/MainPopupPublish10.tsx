import React, { useState } from 'react';
import MainPublish1 from '../MainPublish1';
import { Accordion } from 'react-bootstrap';
import TotalBtnPublish from '../../../common/components/button/TotalBtnPublish';
import TimePickerPublish from '../../../common/components/timepicker/TimePickerPublish';

const MainPopupPublish10 = () => {
  const [activeKey, setActiveKey] = useState<string | null>(null);

  const handleToggle = () => {
    setActiveKey(activeKey === 'expand' ? null : 'expand');
  };

  const [selectedGauge, setSelectedGauge] = useState(0);

  const [selectedStartTime, setSelectedStartTime] = useState<string>('');
  const [selectedEndTime, setSelectedEndTime] = useState<string>('');

  return (
    <>
      {/* 보건지도 */}
      <div
        className='popup_wrap ver3 '
        style={{
          position: 'absolute',
          right: '10px',
          top: '0px',
          // bottom: '32%',
          width: 'fit-content',
        }}
      >
        <header className='popup_header'>
          <div className='popup_input_group mb-10px'>
            <input
              type='text'
              className='my_input w-299px'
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
        <main className='popup_body flex_row'>
          <div className='popup_contents_container'>
            <div className='flex_row'>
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
          <div className='edit_sec_wrap'>
            <div className='bg_wwrap'>
              <h5>보건지도 내용</h5>
              <div className='popup_textarea_wrap'>
                <textarea
                  className='my_textarea popup_textarea'
                  placeholder='보건지도 내용을 입력해주세요.'
                />
                <div className='text_count_wrap'>
                  <span className='text_count'>0/200</span>
                </div>
              </div>
            </div>
            <div className='flex_end mt-20px'>
              <TotalBtnPublish
                btnText='저장'
                className='color1 w-70px h-38px'
              />
            </div>
          </div>
        </main>
      </div>

      {/* 침상안정 */}
      <div
        className='popup_wrap ver3 '
        style={{
          position: 'absolute',
          right: '10px',
          top: '310px',
          width: 'fit-content',
        }}
      >
        <header className='popup_header'>
          <div className='popup_input_group mb-10px'>
            <input
              type='text'
              className='my_input w-299px'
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
        <main className='popup_body flex_row'>
          <div className='popup_contents_container'>
            <div className='flex_row'>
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
          <div className='edit_sec_wrap'>
            <div className='bg_wwrap'>
              <h5 className='mb-15px'>침상안정 시간 선택</h5>
              <div className='time_select_wrap flex_row_between_center'>
                <TimePickerPublish
                  value={selectedStartTime}
                  onChange={(time) => setSelectedStartTime(time)}
                  inputClass='w-139px h-44px'
                />
                <span>-</span>
                <TimePickerPublish
                  value={selectedEndTime}
                  onChange={(time) => setSelectedEndTime(time)}
                  inputClass='w-139px h-44px'
                />
              </div>
            </div>
            <div className='flex_end mt-15px'>
              <TotalBtnPublish
                btnText='저장'
                className='color1 w-70px h-38px'
              />
            </div>
          </div>
        </main>
      </div>

      {/* V/S측정 */}
      <div
        className='popup_wrap ver3 '
        style={{
          position: 'absolute',
          right: '10px',
          top: '580px',
          // bottom: '32%',
          width: 'fit-content',
        }}
      >
        <header className='popup_header'>
          <div className='popup_input_group mb-10px'>
            <input
              type='text'
              className='my_input w-299px'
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
        <main className='popup_body flex_row'>
          <div className='popup_contents_container'>
            <div className='flex_row'>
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
          <div className='edit_sec_wrap'>
            <div className='bg_wwrap'>
              <h5 className='mb-15px'>V/S 측정</h5>
              <div className='vs_edit_wrap'>
                <div className='vs_check_contents_wrap'>
                  <div className='checkbox_group flex_row_between_center'>
                    <input type='checkbox' className='my_checkbox' />
                    <label className='login_label'>
                      <div className='bp flex_row_center'>
                        <span>T 체온</span>

                        <div className='control_btns flex_row'>
                          <button>-0.2</button>
                          <button>-0.1</button>
                          <input
                            type='text'
                            className='my_input'
                            placeholder='입력'
                          />
                          <button>+0.1</button>
                          <button>+0.2</button>
                        </div>
                      </div>
                    </label>
                  </div>
                </div>
                <div className='vs_check_contents_wrap'>
                  <div className='checkbox_group flex_row_between_center'>
                    <input type='checkbox' className='my_checkbox' />
                    <label className='login_label'>
                      <div className='bp flex_row mb-10px'>
                        <div className='flex_col_end'>
                          <span>BP 혈압</span>
                          <span className='point'>수축</span>
                        </div>
                        <div className='control_btns flex_row'>
                          <button>-20</button>
                          <button>-10</button>
                          <input
                            type='text'
                            className='my_input'
                            placeholder='입력'
                          />
                          <button>+10</button>
                          <button>+20</button>
                        </div>
                      </div>
                      <div className='bp flex_row'>
                        <div className='flex_col_end'>
                          <span>BP 혈압</span>
                          <span className='point'>이완</span>
                        </div>

                        <div className='control_btns flex_row'>
                          <button>-20</button>
                          <button>-10</button>
                          <input
                            type='text'
                            className='my_input'
                            placeholder='입력'
                          />
                          <button>+10</button>
                          <button>+20</button>
                        </div>
                      </div>
                    </label>
                  </div>
                </div>
                <div className='vs_check_contents_wrap'>
                  <div className='checkbox_group flex_row_between_center'>
                    <input type='checkbox' className='my_checkbox' />
                    <label className='login_label'>
                      <div className='bp flex_row_center'>
                        <span>P 맥박</span>
                        <div className='control_btns flex_row'>
                          <button>-2</button>
                          <button>-1</button>
                          <input
                            type='text'
                            className='my_input'
                            placeholder='입력'
                          />
                          <button>+1</button>
                          <button>+2</button>
                        </div>
                      </div>
                    </label>
                  </div>
                </div>
                <div className='vs_check_contents_wrap'>
                  <div className='checkbox_group flex_row_between_center'>
                    <input type='checkbox' className='my_checkbox' />
                    <label className='login_label'>
                      <div className='bp flex_row_center'>
                        <span>R 호흡</span>
                        <div className='control_btns flex_row'>
                          <button>-2</button>
                          <button>-1</button>
                          <input
                            type='text'
                            className='my_input'
                            placeholder='입력'
                          />
                          <button>+1</button>
                          <button>+2</button>
                        </div>
                      </div>
                    </label>
                  </div>
                </div>
              </div>
            </div>
            <div className='flex_end mt-15px'>
              <TotalBtnPublish
                btnText='저장'
                className='color1 w-70px h-38px'
              />
            </div>
          </div>
        </main>
      </div>

      {/* 통증척도 */}
      <div
        className='popup_wrap ver3 '
        style={{
          position: 'absolute',
          right: '10px',
          top: '1030px',
          width: 'fit-content',
        }}
      >
        <header className='popup_header'>
          <div className='popup_input_group mb-10px'>
            <input
              type='text'
              className='my_input w-299px'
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
        <main className='popup_body flex_row'>
          <div className='popup_contents_container'>
            <div className='flex_row'>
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
          <div className='edit_sec_wrap'>
            <div className='bg_wwrap'>
              <div className='flex_row_between'>
                <h5 className='mb-15px'>통증 척도</h5>
                <span className='sub-text'>
                  통증척도<span className='point me-7px'>4</span>
                </span>
              </div>
              <div className='btns_group'>
                {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                  <button
                    key={num}
                    className={`gauge ${num <= selectedGauge ? 'active' : ''}`}
                    onClick={() => setSelectedGauge(num)}
                  >
                    {num}
                  </button>
                ))}
              </div>
            </div>
            <div className='flex_end mt-15px'>
              <TotalBtnPublish
                btnText='저장'
                className='color1 w-70px h-38px'
              />
            </div>
          </div>
        </main>
      </div>
      <MainPublish1 />
    </>
  );
};

export default MainPopupPublish10;
