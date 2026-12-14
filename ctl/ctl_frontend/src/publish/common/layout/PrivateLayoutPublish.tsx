import { Outlet } from 'react-router-dom';
import FooterPublish from './private/FooterPublish';
import HeaderPublish from './private/HeaderPublish';
import MenuPublish from './private/MenuPublish';

const PrivateLayoutPublish = () => {
  return (
    <>
      <div className='private_wrap'>
        <MenuPublish />
        <div className='right_wrap'>
          <HeaderPublish />
          <main>
            <div className='main_contents_sec'>
              <div className='maxw-1680px'>
                <Outlet />
              </div>
            </div>
            <FooterPublish />
          </main>
        </div>
      </div>
    </>
  );
};

export default PrivateLayoutPublish;
