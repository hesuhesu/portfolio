import { Outlet } from 'react-router-dom';

/**
 * @file Private 레이아웃 (스캐폴드)
 * @description RouterConfig children 비어 있음 — page:gen 후 라우트·Menu/Header 연동
 */
const PrivateLayout = () => (
  <div className='private_wrap'>
    <main className='main_contents_sec'>
      <div className='maxw-1680px'>
        <Outlet />
      </div>
    </main>
  </div>
);

export default PrivateLayout;
