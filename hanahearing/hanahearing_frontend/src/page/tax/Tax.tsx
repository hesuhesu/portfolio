import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import React from 'react';
import Main from './main/Main';

const Tax: React.FC = () => {
  const { key } = useLocation();

  return (
    <Routes>
      {/* 세금계산서 발급조회 */}
      <Route key={key} path={'/'} element={<Main />} />

      <Route
        key={key}
        path={'*'}
        element={<Navigate to={'/hana/not_found'} />}
      />
    </Routes>
  );
};

export default Tax;
