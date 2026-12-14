const FooterPublish = () => {
  return (
    <footer className='private_footer'>
      <div className='footer_contents_wrap flex_row_between_center'>
        {/* 텍스트 실제 정보로 변경 필요 */}
        <div className='left'>
          <span>
            <b>고객센터</b>
            T.070-1234-5678
          </span>
          <span>
            <b>이메일</b>
            admin@gmail.com
          </span>
          <span>Copyright © 2024 STRAUMANN. All rights reserved</span>
        </div>
        <select name='' id='' className='my_select w-140px footer-select'>
          <option value=''>Family 사이트</option>
        </select>
      </div>
    </footer>
  );
};

export default FooterPublish;
