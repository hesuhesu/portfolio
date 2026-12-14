const FooterPublish = () => {
  return (
    <footer className='private_footer'>
      <div className='footer_contents_wrap flex_row_between_center align-items-end'>
        <div className='f-left flex_col'>
          <b className='footer_logo mb-8px'>관세법인 씨티엘</b>
          <div className='flex_row_center_wrap g-20px gtb-8px'>
            <span className='footer_text'>
              <b>주소</b>
              (06049) 서울시 강남구 논현로146길 42
            </span>
            <span className='footer_text'>
              <b>대표자</b>
              이은주
            </span>
            <span className='footer_text'>
              <b>사업자등록번호</b>
              119-81-60053
            </span>
            <span className='footer_text'>
              <b>TEL</b>
              02-540-7691
            </span>
            <span className='footer_text'>
              <b>FAX</b>
              02-540-7694
            </span>
            <span className='footer_text'>
              <b>E-mail</b>
              care@ctlcustoms.com
            </span>
          </div>
        </div>
        <span className='copyright'>Copyrightⓒctl All Rights Reserved</span>
      </div>
    </footer>
  );
};

export default FooterPublish;
