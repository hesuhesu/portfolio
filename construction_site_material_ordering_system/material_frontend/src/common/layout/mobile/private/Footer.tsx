const Footer = () => {
  return (
    <footer className='mobile_footer'>
      <div className='footer_contents_wrap'>
        <div className='flex_row_center'>
          <span>
            {/* <b>고객센터</b>
            T.070-1234-5678 */}
            <img
              src={`${import.meta.env.VITE_URL_PATH}/lee-1.svg`}
              alt='logo'
              height={20}
            />
          </span>
          <span>
            <b>이메일</b>
            leegosu153@gmail.com
          </span>
        </div>

        <span className='copy'>
          COPYRIGHT ⓒ ALL RIGHTS 관리고수이대리.CO.LTD.RES
        </span>
      </div>
    </footer>
  );
};

export default Footer;
