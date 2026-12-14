import { Outlet } from 'react-router-dom';

const PublicLayoutPublish = () => {
  return (
    <>
      <div className='public_wrap'>
        <div className='login_contents_wrap'>
          <a href='' className='mb-36px'>
            <img
              alt='관세법인 씨티엘 LOGO'
              src={`${import.meta.env.VITE_BASE_URL}/assets/images/logo_bk.png`}
              width={194}
              height={42}
            />
          </a>

          <Outlet />
        </div>
      </div>
    </>
  );
};

export default PublicLayoutPublish;
