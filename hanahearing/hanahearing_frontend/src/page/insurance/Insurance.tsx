import React from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { Detail } from './detail/Detail';
import { Management } from './management/Management';
import { DeviceManagement } from './management/DeviceManagement';
import { DeviceDetail } from './detail/DeviceDetail';

const Insurance: React.FC = () => {
  const URL = process.env.REACT_APP_URL_PATH ?? '';
  const { key } = useLocation();

  return (
    <Routes>
      {/* 보청기 구입 급여 청구 상세 조회 */}
      <Route key={key} path={'/accessory/detail/:id'} element={<Detail />} />

      {/* 보청기 구입 급여 청구 */}
      <Route
        key={key}
        path={'/accessory/management'}
        element={<Management />}
      />

      {/* 후기 적합관리 급여 청구 상세 조회 */}
      <Route key={key} path={'/device/detail/:id'} element={<DeviceDetail />} />

      {/* 후기 적합관리 급여 청구 관리 */}
      <Route
        key={key}
        path={'/device/management'}
        element={<DeviceManagement />}
      />

      <Route
        key={key}
        path={'*'}
        element={<Navigate to={`${URL}/not_found`} />}
      />
    </Routes>
  );
};

export default Insurance;
