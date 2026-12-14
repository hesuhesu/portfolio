import React from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Management from './management/Management';
import Detail from './detail/Detail';
import Register from './register/Register';

const MobileCustomer: React.FC = () => {
  const URL = process.env.REACT_APP_URL_PATH ?? '';
  const { key } = useLocation();

  return (
    <Routes>
      {/* 고객 관리 */}
      <Route key={key} path={'/management'} element={<Management />} />
      {/* 고객 상세 */}
      <Route key={key} path={'/management/:id'} element={<Detail />} />
      {/* 고객 등록 */}
      <Route key={key} path={'/register'} element={<Register />} />

      <Route
        key={key}
        path={'*'}
        element={<Navigate to={`${URL}/not_found`} />}
      />
    </Routes>
  );
};

export default MobileCustomer;
