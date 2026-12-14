import React from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Tab1 from './tab1/MedicineManagementTab1';
import Tab2 from './tab2/MedicineManagementTab2';

const MedicineManagement: React.FC = () => {
  const URL = import.meta.env.VITE_URL_PATH ?? '';
  const { key } = useLocation();

  return (
    <Routes>
      {/** 약품 등록  */}
      <Route key={key} path={'/tab-1'} element={<Tab1 />} />

      {/** 약품 현황 및 재고 */}
      <Route key={key} path={'/tab-2'} element={<Tab2 />} />

      <Route
        key={key}
        path={'*'}
        element={<Navigate to={`${URL}/not_found`} />}
      />
    </Routes>
  );
};

export default MedicineManagement;
