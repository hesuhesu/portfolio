import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import React from 'react';
import EmaManage from './ema-manage/EmaManage';

const AppManagement: React.FC = () => {
  const URL = process.env.REACT_APP_URL_PATH ?? '';
  const { key } = useLocation();

  return (
    <Routes>
      {/** 청취기록 문항 관리 */}
      <Route key={key} path={'/ema_manage/*'} element={<EmaManage />} />

      <Route
        key={key}
        path={'*'}
        element={<Navigate to={`${URL}/not_found`} />}
      />
    </Routes>
  );
};

export default AppManagement;
