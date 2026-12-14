import React from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import LoginPublish1 from './login/LoginPublish1';
import LoginPublish2 from './login/LoginPublish2';
import LoginPublish3 from './login/LoginPublish3';
import LoginModalPublish from './login/modal/LoginModalPublish';

const PublicPublishRouter: React.FC = () => {
  const { key } = useLocation();
  return (
    <Routes>
      <Route key={key} path={'/1'} element={<LoginPublish1 />} />
      <Route key={key} path={'/2'} element={<LoginPublish2 />} />
      <Route key={key} path={'/3'} element={<LoginPublish3 />} />
      <Route key={key} path={'/modal'} element={<LoginModalPublish />} />
    </Routes>
  );
};

export default PublicPublishRouter;
