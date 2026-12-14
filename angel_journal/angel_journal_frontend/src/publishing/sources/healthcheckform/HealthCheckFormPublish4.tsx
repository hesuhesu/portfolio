import React from 'react';
import HealthCheckSideBarPublish from '../../common/layout/HealthCheckSideBarPublish';
import TotalBtnPublish from '../../common/components/button/TotalBtnPublish';

const HealthCheckFormPublish4 = () => {
  return (
    <div className='healthcheck_wrap'>
      <HealthCheckSideBarPublish />
      <section className='right_contents_wrap2'>
        <div className='form_title'>
          진료를 받기 전에 아픈 증상을 작성해주세요.
        </div>
        <button className='home_btn'></button>
        <article className='form_name_wrap'>
          <span>
            <b>김도윤</b>의 문진표
          </span>
        </article>
        <div className='health_form_wrap'>
          <div className='health_quest_group'>
            <h5>1. 어디가 아픈가요?</h5>
            <div className='health_check_wrap'>
              <label className='check_btn_group'>
                <button className='num_btn'>1</button>
                <span>머리</span>
              </label>
              <label className='check_btn_group'>
                <button className='num_btn'>2</button>
                <span>배</span>
              </label>
              <label className='check_btn_group'>
                <button className='num_btn'>3</button>
                <span>감기</span>
              </label>
              <label className='check_btn_group'>
                <button className='num_btn'>4</button>
                <span>상처</span>
              </label>
              <label className='check_btn_group active flex1'>
                <button className='num_btn'>5</button>
                <span>기타</span>
                <input
                  type='text'
                  className='my_input healthcheck_input'
                  value={'오른쪽 팔'}
                />
              </label>
            </div>
          </div>
          <div className='health_quest_group'>
            <h5>2. 언제부터 아팠나요?</h5>
            <div className='health_check_wrap'>
              <label className='check_btn_group'>
                <button className='num_btn'>1</button>
                <span>오늘</span>
              </label>
              <label className='check_btn_group'>
                <button className='num_btn'>2</button>
                <span>어제</span>
              </label>
              <label className='check_btn_group'>
                <button className='num_btn'>3</button>
                <span>며칠 전부터 계속</span>
              </label>
              <label className='check_btn_group'>
                <button className='num_btn'>4</button>
                <span>모름</span>
              </label>
            </div>
          </div>
          <div className='health_quest_group'>
            <h5>
              3. 얼마나 아픈가요?
              <span>(얼마나 아픈지 숫자를 선택해주세요.)</span>
            </h5>
            <div className='health_gauge_wrap'>
              <div className='emoji_wrap'>
                <article className='emoji'>
                  <img
                    alt='emoji'
                    src={`${import.meta.env.VITE_URL_PATH}/assets/images/healthcheck_pain1.svg`}
                    className='emoji_icon'
                  />
                </article>
                <article className='emoji'>
                  <img
                    alt='emoji'
                    src={`${import.meta.env.VITE_URL_PATH}/assets/images/healthcheck_pain2.svg`}
                    className='emoji_icon'
                  />
                </article>
                <article className='emoji'>
                  <img
                    alt='emoji'
                    src={`${import.meta.env.VITE_URL_PATH}/assets/images/healthcheck_pain3.svg`}
                    className='emoji_icon'
                  />
                </article>
                <article className='emoji'>
                  <img
                    alt='emoji'
                    src={`${import.meta.env.VITE_URL_PATH}/assets/images/healthcheck_pain4.svg`}
                    className='emoji_icon'
                  />
                </article>
                <article className='emoji'>
                  <img
                    alt='emoji'
                    src={`${import.meta.env.VITE_URL_PATH}/assets/images/healthcheck_pain5.svg`}
                    className='emoji_icon'
                  />
                </article>
                <article className='emoji'>
                  <img
                    alt='emoji'
                    src={`${import.meta.env.VITE_URL_PATH}/assets/images/healthcheck_pain6.svg`}
                    className='emoji_icon'
                  />
                </article>
              </div>
              <div className='dashed_wrap'>
                <div className='dashed_border1'></div>
                <div className='dashed_border2'></div>
                <div className='dashed_border3'></div>
                <div className='dashed_border4'></div>
              </div>
              <div className='gauge_btns_wrap'>
                <button className='pain_gauge'>0</button>
                <button className='pain_gauge'>1</button>
                <button className='pain_gauge'>2</button>
                <button className='pain_gauge active'>3</button>
                <button className='pain_gauge'>4</button>
                <button className='pain_gauge'>5</button>
                <button className='pain_gauge'>6</button>
                <button className='pain_gauge'>7</button>
                <button className='pain_gauge'>8</button>
                <button className='pain_gauge'>9</button>
                <button className='pain_gauge'>10</button>
              </div>
              <div className='gauge_guide_text_wrap'>
                <span className='gauge_text1'>통증없음</span>
                <span className='gauge_text2'>
                  약간의 통증이 있으나
                  <br />
                  참을 수 있음
                </span>
                <span className='gauge_text3'>
                  아파서 수업하기
                  <br />
                  힘들 정도
                </span>
                <span className='gauge_text4'>
                  너무 아파 약을
                  <br />
                  먹어야 할 정도
                </span>
                <span className='gauge_text5'>
                  너무 아파 병원에
                  <br />
                  가야 할 정도
                </span>
              </div>
            </div>
          </div>
        </div>
        <div className='flex_row_between health_bottom_btns_wrap'>
          <TotalBtnPublish btnText='이전' className='line health_check' />
          <TotalBtnPublish btnText='다음' className='color1 health_check' />
        </div>
      </section>
    </div>
  );
};

export default HealthCheckFormPublish4;
