import React from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import LoginPublish1 from './login/LoginPublish1';
import LoginPublish2 from './login/LoginPublish2';
import LoginPublish3 from './login/LoginPublish3';
import LoginModalPublish1 from './login/modal/LoginModalPublish1';
import LoginModalPublish2 from './login/modal/LoginModalPublish2';

const PublicPublishRouter: React.FC = () => {
  const { key } = useLocation();
  return (
    <Routes>
      <Route key={key} path={'/1'} element={<LoginPublish1 />} />
      <Route key={key} path={'/2'} element={<LoginPublish2 />} />
      <Route key={key} path={'/3'} element={<LoginPublish3 />} />
      <Route key={key} path={'/modal1'} element={<LoginModalPublish1 />} />
      <Route key={key} path={'/modal2'} element={<LoginModalPublish2 />} />
    </Routes>
  );
};

export default PublicPublishRouter;
