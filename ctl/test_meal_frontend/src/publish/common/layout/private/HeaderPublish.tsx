const HeaderPublish = () => {
  return (
    <>
      <header className='header'>
        <div className='header_contents_wrap web'>
          <article className='left flex_row_center'>
            <div className='local_nav'>
              <span className='menu1'>menu1</span>
              <span className='menu2'>menu2</span>
            </div>
          </article>
          <article className='right flex_row_center g-16px'>
            <div className='h_alarm_wrap'>
              <button className='header_alarm' aria-label='알림'>
                <div className='alarm_count'>21</div>
              </button>
            </div>
          </article>
        </div>
      </header>
    </>
  );
};

export default HeaderPublish;
