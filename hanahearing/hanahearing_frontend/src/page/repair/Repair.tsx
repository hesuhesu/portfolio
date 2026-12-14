import React from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Management from './management/Management';
import ManagementDetail from './management_detail/ManagementDetail';

const Repair: React.FC = () => {
  const URL = process.env.REACT_APP_URL_PATH ?? '';
  const { key } = useLocation();

  return (
    <Routes>
      {/* 수리관리 * */}
      <Route key={key} path={'/management'} element={<Management />} />
      {/* 수리관리 상세 * */}
      <Route
        key={key}
        path={'/management/detail/:id'}
        element={<ManagementDetail />}
      />
      <Route
        key={key}
        path={'*'}
        element={<Navigate to={`${URL}/not_found`} />}
      />
    </Routes>
  );
};

export default Repair;
