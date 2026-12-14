import TotalBtnPublish from '../../../common/components/button/TotalBtnPublish';

const MoContactPublish2 = () => {
  return (
    <>
      <section className='main_contents_sec'>
        <h3 className='title'>상세정보</h3>

        <ul className='my_list_wrap uld mb-16px'>
          <li>
            <div className='detail_wrap'>
              <p>이름</p>
              <span>홍길동</span>
            </div>
          </li>
          <li>
            <div className='detail_wrap'>
              <p>상태</p>
              <span className='m-0 status b'>대기</span>
            </div>
          </li>
          <li>
            <div className='detail_wrap'>
              <p>연락처</p>
              <span>010-1234-5678</span>
            </div>
          </li>
          <li>
            <div className='detail_wrap'>
              <p>등록일자</p>
              <span>2025.10.13</span>
            </div>
          </li>
          <li>
            <div className='detail_wrap'>
              <p>이메일</p>
              <span>honghill@naver.com</span>
            </div>
          </li>
          <li>
            <div className='detail_wrap'>
              <p>내용</p>
              <span>
                신청 견적 문의
                <br />
                신청 견적 문의
              </span>
            </div>
          </li>
        </ul>

        <div className='flex_end g-8px'>
          <TotalBtnPublish btnText='완료 처리' className='color3' />
          <TotalBtnPublish btnText='삭제' className='red' />
        </div>
      </section>
    </>
  );
};

export default MoContactPublish2;
