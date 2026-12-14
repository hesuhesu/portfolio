import React from 'react';
import MainPublish1 from '../MainPublish1';
import { Tooltip } from 'react-tooltip';

const MainTooltipPublish1 = () => {
  return (
    <>
      <div
        className='tooltip_wrap detail'
        style={{ position: 'absolute', top: '500px', left: '10%' }}
      >
        <div className='tooltip_content_sec'>
          <h5>건강상태</h5>
          <ul>
            <li>
              뇌전증(2023.1월 증상/평균 월 1회 경련, 졸린듯이 멍함 가슴에 손을
              대봤을때 심장이 많이 뜀, 잠시 눞혀 놓으면 곧 좋아짐) 토피라정 복용
            </li>
          </ul>
        </div>
        <div className='tooltip_content_sec'>
          <h5>주의사항</h5>
          <ul>
            <li>예민한 소리에 경련 주의(항히스타민주의)</li>
          </ul>
        </div>
      </div>
      <div
        className='tooltip_wrap'
        style={{ position: 'absolute', top: '500px', right: '10%' }}
      >
        <p className='t-center'>
          맞춤처방 입력란에 등록 처방이 자동 표시되어
          <br />
          한번의 클릭으로 빠르게 입력 가능합니다.
        </p>
      </div>
      <div
        className='tooltip_wrap'
        style={{ position: 'absolute', top: '500px', right: '3%' }}
      >
        <p>
          김천사 10명
          <br />
          홍길동 2명
        </p>
      </div>
      {/* react-tooltip 사용 시 wrap 예시 -> className wrap2로 바꿔서 넣으시면 됩니다. */}
      <Tooltip
        id='my-tooltip'
        place='bottom'
        opacity={1}
        noArrow={true}
        offset={0}
        className='tooltip_wrap2 detail'
      >
        <div className='tooltip_content_sec'>
          <h5>건강상태</h5>
          <ul>
            <li>
              뇌전증(2023.1월 증상/평균 월 1회 경련, 졸린듯이 멍함 가슴에 손을
              대봤을때 심장이 많이 뜀, 잠시 눞혀 놓으면 곧 좋아짐) 토피라정 복용
            </li>
          </ul>
        </div>
        <div className='tooltip_content_sec'>
          <h5>주의사항</h5>
          <ul>
            <li>예민한 소리에 경련 주의(항히스타민주의)</li>
          </ul>
        </div>
      </Tooltip>
      {/* react-tooltip 사용 시 사용할 버튼 등 영역에 data-tooltip-id= 추가 */}
      <MainPublish1 />
    </>
  );
};

export default MainTooltipPublish1;
