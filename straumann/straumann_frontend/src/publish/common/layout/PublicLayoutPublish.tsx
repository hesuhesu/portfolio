import { Outlet } from 'react-router-dom';

const PublicLayoutPublish = () => {
  return (
    <>
      <div className='login_wrap'>
        <section className='login_contents'>
          <Outlet />
        </section>
      </div>
    </>
  );
};

export default PublicLayoutPublish;
