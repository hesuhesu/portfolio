import TotalBtnPublish from '../../../common/components/button/TotalBtnPublish';

const MobileMypagePublish = () => {
  return (
    <>
      <section className='mo_filter_sec mb-16px'>
        <div className='grey_bg'>
          <p className='user'>
            <span>홍길동</span>
            <span>2024.10.13</span>
          </p>
          <p className='email'>
            <span>hongildong@gmail.com</span>
          </p>
          <p className='phone'>
            <span>010-1234-5678</span>
          </p>
          <p className='company'>
            <span>(주)자재발주시스템</span>
            <span>
              대표자
              <button className='edit' />
            </span>
          </p>
        </div>
      </section>
      <section className='main_contents_sec'>
        <div className='flex_row_between_center'>
          <h3 className='title'>
            소속현장<span className='point'>12</span>건
          </h3>
          <TotalBtnPublish btnText='현장 검색' className='color1' />
        </div>

        <ul className='my_list_wrap uld'>
          <li>
            <div className='li_top_contents mb-12px'>
              <p className='flex_row_center'>
                <span>경기도 000현장A구역</span>
                <span>직무</span>
              </p>
              <p className='flex_row_center'>
                <span>지구 1팀</span>
                <span>현장관리자</span>
                <span className='m-0 status d'>거절</span>
              </p>
            </div>
            <TotalBtnPublish btnText='입장' className='color3 w-100' disabled />
          </li>
          {Array.from({ length: 16 }, (_, i) => (
            <li>
              <div className='li_top_contents mb-12px'>
                <p className='flex_row_center'>
                  <span>경기도 000현장A구역</span>
                  <span>직무</span>
                </p>
                <p className='flex_row_center'>
                  <span>지구 1팀</span>
                  <span>현장관리자</span>
                  <span className='m-0 status a'>승인</span>
                </p>
              </div>
              <TotalBtnPublish btnText='입장' className='color3 w-100' />
            </li>
          ))}
        </ul>
      </section>
    </>
  );
};

export default MobileMypagePublish;
