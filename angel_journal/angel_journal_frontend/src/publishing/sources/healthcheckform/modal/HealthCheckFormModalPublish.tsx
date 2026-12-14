import React from 'react';
import HealthCheckFormPublish5 from '../HealthCheckFormPublish5';
import BasicModalPublish from '../../../common/components/modal/BasicModalPublish';

const HealthCheckFormModalPublish = () => {
  return (
    <>
      <BasicModalPublish
        modalClass='w-400px'
        modalText={
          <>
            문진표를 보건선생님께 보냈어요.
            <br />
            보낸 순서대로 처치를 받을 수 있으니
            <br />
            내 이름이 불릴 때까지 조용히 기다립니다.
            <br />
            <br />
            <span className='point2'>10</span>초 후 자동으로 닫혀요
          </>
        }
      />
      <HealthCheckFormPublish5 />
    </>
  );
};

export default HealthCheckFormModalPublish;
