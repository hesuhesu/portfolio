import React from 'react';
import HealthCheckSideBarPublish from '../../common/layout/HealthCheckSideBarPublish';
import TotalBtnPublish from '../../common/components/button/TotalBtnPublish';

const HealthCheckFormPublish5 = () => {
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
            <h5>4. 약은 먹었나요?</h5>
            <div className='health_check_wrap'>
              <label className='check_btn_group'>
                <button className='num_btn'>1</button>
                <span>아니오</span>
              </label>
              <label className='check_btn_group'>
                <button className='num_btn'>2</button>
                <span>예</span>
              </label>
              <div className='health_input_wrap flex_row_center'>
                <span>약이름</span>
                <input
                  type='text'
                  className='my_input healthcheck_input mr-30px'
                  value={'약'}
                />
                <span>먹은 시간</span>
                <input type='text' className='my_input healthcheck_input' />
              </div>
            </div>
          </div>
          <div className='health_quest_group'>
            <h5>5. 약이나 음식에 알레르기가 있나요?</h5>
            <div className='health_check_wrap'>
              <label className='check_btn_group'>
                <button className='num_btn'>1</button>
                <span>없다.</span>
              </label>
              <label className='check_btn_group'>
                <button className='num_btn'>2</button>
                <span>있다. (알레르기 약이나 음식 이름을 적어주세요)</span>
              </label>
            </div>
            <div className='health_input_wrap flex_row_center health_input_wrap2'>
              <span>약이름</span>
              <input
                type='text'
                className='my_input healthcheck_input mr-30px'
                value={'약'}
              />
              <span>음식 이름</span>
              <input type='text' className='my_input healthcheck_input' />
            </div>
          </div>
          <div className='health_quest_group'>
            <h5>
              6. 보건선생님께 바라는 것이 있나요?
              <span>(없으면 적지 않아도 됩니다.)</span>
            </h5>
            <div className='health_textarea_wrap'>
              <textarea className='my_textarea healthcheck_input healthcheck_textarea'>
                없습니다.
              </textarea>
            </div>
          </div>
        </div>
        <div className='flex_row_between health_bottom_btns_wrap'>
          <TotalBtnPublish btnText='이전' className='line health_check' />
          <TotalBtnPublish
            btnText='작성 완료'
            className='color1 health_check'
          />
        </div>
      </section>
    </div>
  );
};

export default HealthCheckFormPublish5;
