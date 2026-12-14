import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import React from 'react';
import HQ from './hq/HQ';
import Franchise from './franchise/Franchise';

const Account: React.FC = () => {
  const URL = process.env.REACT_APP_URL_PATH ?? '';
  const { key } = useLocation();

  return (
    <Routes>
      <Route key={key} path={'/hq'} element={<HQ />} />
      <Route key={key} path={'/franchise'} element={<Franchise />} />
      <Route
        key={key}
        path={'*'}
        element={<Navigate to={`${URL}/not_found`} />}
      />
    </Routes>
  );
};

export default Account;
