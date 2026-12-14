import React from 'react';
import SearchTotalPublish7 from '../SearchTotalPublish7';

const SearchTotalPopupPublish2 = () => {
  return (
    <>
      {/* 검색/집계 - 대기자 전체 명단 - 문진표 상세보기 */}
      <div
        className='popup_wrap ver1'
        style={{
          position: 'absolute',
          left: '50%',
          top: 'calc(50% + 60px)',
          transform: 'translate(-50%,-50%)',
        }}
      >
        <header className='popup_header'>
          <h3>문진표 상세보기</h3>
          <button className='popup_closed'>
            <img
              alt='closed icon'
              src={`${import.meta.env.VITE_URL_PATH}/assets/icons/popup_closed-icon.svg`}
              className=''
            />
          </button>
        </header>
        <main className='popup_body'>
          <div className='wrap_bg_card'>
            <div className='flex_row'>
              <span>
                학년/반<span className='point'>1학년 1반</span>
              </span>
              <span>
                번호<span className='point'>20번</span>
              </span>
              <span className='flex_row_center'>
                이름
                <span className='point flex_row_center'>
                  <span className='mark1' />
                  김동휘
                </span>
              </span>
              <span>
                성별<span className='point'>남성</span>
              </span>
            </div>
          </div>
          <div className='input_group'>
            <span>1. 어디가 아픈가요?</span>
            <div className='answer_wrap'>
              <p>오른쪽 팔</p>
            </div>
          </div>
          <div className='input_group'>
            <span>2. 언제부터 아팠나요?</span>
            <div className='answer_wrap'>
              <p>쉬는 시간에 친구랑 놀다가 손가락을 다침</p>
            </div>
          </div>
          <div className='input_group'>
            <div className='flex_row_between mb-15px'>
              <span className='title'>3. 얼마나 아픈가요?</span>
              <span>
                통증척도<span className='point me-7px'>4</span>
              </span>
            </div>

            <div className='btns_group'>
              <div className='gauge'>0</div>
              <div className='gauge'>1</div>
              <div className='gauge'>2</div>
              <div className='gauge'>3</div>
              <div className='gauge active'>4</div>
              <div className='gauge'>5</div>
              <div className='gauge'>6</div>
              <div className='gauge'>7</div>
              <div className='gauge'>8</div>
              <div className='gauge'>9</div>
              <div className='gauge'>10</div>
            </div>
          </div>
          <div className='input_group mb-30px'>
            <span className='mb-25px'>4. 약은 먹었나요?</span>
            <div className='radio_wrap mb-18px'>
              <div className='radio_group'>
                <input type='radio' id='op1' name='options' value='option1' />
                <label htmlFor='op1'>아니오</label>
              </div>
              <div className='radio_group'>
                <input type='radio' id='op2' name='options' value='option2' />
                <label htmlFor='op2'>예</label>
              </div>
            </div>
          </div>
          <div className='input_group'>
            <span>5. 알러지가 있다면 적어주세요.</span>
            <div className='answer_wrap'>
              <p>없음</p>
            </div>
          </div>
          <div className='input_group mb-0px'>
            <span>6. 보건선생님께 바라는 것이 있나요?</span>
            <div className='answer_wrap'>
              <p>아니오</p>
            </div>
          </div>
        </main>
      </div>
      <SearchTotalPublish7 />
    </>
  );
};

export default SearchTotalPopupPublish2;
