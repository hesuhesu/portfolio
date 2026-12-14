import { Outlet } from 'react-router-dom';

const PublicLayoutPublish = () => {
  return (
    <>
      <div className='login_wrap'>
        <section className='login_contents'>
          <button className='login_close_btn'>
            <img
              alt='closed icon'
              src={`${import.meta.env.VITE_URL_PATH}/assets/icons/modal_closed.svg`}
              className='intro_logo_img'
            />
          </button>
          <Outlet />
        </section>
      </div>
    </>
  );
};

export default PublicLayoutPublish;
