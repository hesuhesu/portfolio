import React from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import PolicyPrivacy from './features/PolicyPrivacy';
import PolicyService from './features/PolicyService';

const Policy: React.FC = () => {
  const URL = process.env.REACT_APP_URL_PATH ?? '';
  const { key } = useLocation();

  return (
    <Routes>
      {/* 이용약관 */}
      <Route key={key} path={'/service'} element={<PolicyService />} />

      {/* 개인정보처리방침 */}
      <Route key={key} path={'/privacy'} element={<PolicyPrivacy />} />

      <Route
        key={key}
        path={'*'}
        element={<Navigate to={`${URL}/not_found`} />}
      />
    </Routes>
  );
};

export default Policy;
