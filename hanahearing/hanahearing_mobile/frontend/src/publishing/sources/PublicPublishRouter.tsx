import React from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';

const PublicPublishRouter: React.FC = () => {
  const { key } = useLocation();
  return (
    <Routes>
      {/* <Route key={key} path={'/1'} element={<LoginPublish1 />} /> */}
    </Routes>
  );
};

export default PublicPublishRouter;
