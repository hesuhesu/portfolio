import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import React from 'react';
import Main from './main/Main';

const MobileDashboard: React.FC = () => {
  const URL = process.env.REACT_APP_URL_PATH ?? '';
  const { key } = useLocation();

  return (
    <Routes>
      <Route key={key} path={'/'} element={<Main />} />
      <Route
        key={key}
        path={'*'}
        element={<Navigate to={`${URL}/not_found`} />}
      />
    </Routes>
  );
};

export default MobileDashboard;
