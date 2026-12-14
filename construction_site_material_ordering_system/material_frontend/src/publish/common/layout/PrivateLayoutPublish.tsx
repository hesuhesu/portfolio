import { Outlet } from 'react-router-dom';
import FooterLayoutPublish from './FooterLayoutPublish';
import HeaderLayoutPublish from './HeaderLayoutPublish';
import WebNavLayoutPublish from './WebNavLayoutPublish';

const PrivateLayoutPublish = () => {
  return (
    <>
      <div className='private_wrap'>
        <WebNavLayoutPublish />
        <div className='right_wrap'>
          <HeaderLayoutPublish />
          <main>
            <Outlet />
            <FooterLayoutPublish />
          </main>
        </div>
      </div>
    </>
  );
};

export default PrivateLayoutPublish;
