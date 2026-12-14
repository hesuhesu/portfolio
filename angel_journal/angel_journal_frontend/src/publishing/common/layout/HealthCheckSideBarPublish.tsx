import React from 'react';

const HealthCheckSideBarPublish = () => {
  return (
    <section className='side_list_wrap'>
      <div className='side_header'>
        <h3>진료 대기</h3>
        <h3>
          <span className='point'>19</span>명
        </h3>
      </div>
      <div className='wait_list_wrap'>
        <ul>
          <li className='active'>
            <span>김OO</span>
            <div className='state'>진료중</div>
          </li>
          <li>
            <span>남지호</span>
            <div className='state'>대기 1</div>
          </li>
          {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((item) => (
            <li>
              <span>나연희</span>
              <div className='state'>대기 1</div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default HealthCheckSideBarPublish;
