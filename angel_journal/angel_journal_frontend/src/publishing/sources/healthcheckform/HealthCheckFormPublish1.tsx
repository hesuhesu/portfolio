import React from 'react';
import HealthCheckSideBarPublish from '../../common/layout/HealthCheckSideBarPublish';

const HealthCheckFormPublish1 = () => {
  return (
    <div className='healthcheck_wrap'>
      <HealthCheckSideBarPublish />
      <section className='right_contents_wrap'>
        <div>
          <h2>보건실 문진표 작성하기</h2>
          <div>
            <p className='health-p1'>
              대기하는 동안 학년반 선택 후 문진표를 작성해 주세요.
            </p>
            <p className='health-p2'>
              <span>너무 아프면</span>&nbsp;바로 선생님께 오세요.
            </p>
          </div>
        </div>

        <div className='grade_btns_scroll'>
          <div className='grade_btns_wrap'>
            <button>1학년</button>
            <button className='active'>2학년</button>
            {[3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15].map((item) => (
              <button>{item}학년</button>
            ))}
          </div>
        </div>

        <div className='right_bottom_wrap'>
          <img
            alt='notice img'
            src={`${import.meta.env.VITE_URL_PATH}/assets/images/healthcheck_img3.png`}
            className='notice_img_icon'
          />
          <p>
            <b>문진표 작성후에는</b>
            <br />내 이름이 불릴 때까지 조용히 기다립니다.
          </p>
        </div>
      </section>
    </div>
  );
};

export default HealthCheckFormPublish1;
