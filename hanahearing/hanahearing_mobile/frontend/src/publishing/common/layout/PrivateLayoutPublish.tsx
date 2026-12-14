import { Outlet } from 'react-router-dom';
import MenuPublish from './private/MenuPublish';

const PrivateLayoutPublish = () => {
  return (
    <>
      <div className="private_wrap">
        <main>
          <Outlet />
        </main>
        <MenuPublish />
      </div>
    </>
  );
};

export default PrivateLayoutPublish;
