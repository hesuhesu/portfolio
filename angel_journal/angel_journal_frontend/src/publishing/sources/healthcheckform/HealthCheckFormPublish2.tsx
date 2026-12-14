import React from 'react';
import HealthCheckSideBarPublish from '../../common/layout/HealthCheckSideBarPublish';
import TotalBtnPublish from '../../common/components/button/TotalBtnPublish';

const HealthCheckFormPublish2 = () => {
  return (
    <div className='healthcheck_wrap'>
      <HealthCheckSideBarPublish />
      <section className='right_contents_wrap'>
        <h4 className='sub-title'>이름을 선택해주세요.</h4>
        <button className='home_btn'></button>
        <div className='grade_btns_scroll'>
          <div className='grade_btns_wrap'>
            <button>1. 강민준</button>
            <button className='active'>2. 강서연</button>
            {Array.from({ length: 28 }, (_, i) => i + 3).map((item) => (
              <button key={item}>{item}. 고은지</button>
            ))}
          </div>
        </div>

        <TotalBtnPublish btnText='이전' className='line health_check' />
      </section>
    </div>
  );
};

export default HealthCheckFormPublish2;
