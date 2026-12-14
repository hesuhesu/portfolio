import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Main from '../schedule/main/Main';
import React from 'react';

const Schedule: React.FC = () => {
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

export default Schedule;
