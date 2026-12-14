import { Outlet } from 'react-router-dom';

const PublicLayoutPublish = () => {
  return (
    <>
      <div className="public_wrap">
        <div className="login_contents_wrap">
          <Outlet />
        </div>
      </div>
    </>
  );
};

export default PublicLayoutPublish;
