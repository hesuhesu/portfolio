const Footer = () => {
  return (
    <footer className='private_footer'>
      <div className='footer_contents_wrap'>
        <span>
          {/* <b>관리고수</b>
          이대리 */}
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
        <span>COPYRIGHT ⓒ ALL RIGHTS 관리고수이대리.CO.LTD.RES</span>
      </div>
    </footer>
  );
};

export default Footer;
