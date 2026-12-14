import React from 'react';
import MainPopupPublish2 from './MainPopupPublish2';

const MainPopupPublish3 = () => {
  return (
    <>
      <div
        className='tooltip_wrap detail'
        style={{ position: 'absolute', top: '20px', right: '10%' }}
      >
        <div className='tooltip_content_sec'>
          <h5>건강상태</h5>
          <button className='detailpopup_edit' />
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
        className='tooltip_wrap detail'
        style={{ position: 'absolute', top: '220px', right: '10%' }}
      >
        <div className='tooltip_content_sec'>
          <h5>건강상태</h5>
          <button className='detailpopup_check' />
          <textarea
            className='my_textarea popup_textarea'
            placeholder='건강상태를 입력해주세요.'
          />
        </div>
        <div className='tooltip_content_sec'>
          <h5>주의사항</h5>
          <textarea
            className='my_textarea popup_textarea'
            placeholder='주의사항을 입력해주세요.'
          />
        </div>
      </div>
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
      <MainPopupPublish2 />
    </>
  );
};

export default MainPopupPublish3;
