import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import React from 'react';
import Tab1 from './tab1/BasicDataTab1';
import Tab2 from './tab2/BasicDataTab2';
import Tab3 from './tab3/BasicDataTab3';
import Tab4 from './tab4/BasicDataTab4';
import Tab5 from './tab5/BasicDataTab5';

const BasicData: React.FC = () => {
  const URL = import.meta.env.VITE_URL_PATH ?? '';
  const { key } = useLocation();

  return (
    <Routes>
      {/** 학생/요보호자 등록  */}
      <Route key={key} path={'/tab-1'} element={<Tab1 />} />

      {/** 교직원 등록 및 현황 */}
      <Route key={key} path={'/tab-2'} element={<Tab2 />} />

      {/** 기타 인원 등록 및 현황 */}
      <Route key={key} path={'/tab-3'} element={<Tab3 />} />

      {/** 맞춤처방관리 */}
      <Route key={key} path={'/tab-4'} element={<Tab4 />} />

      {/** 병명등록 */}
      <Route key={key} path={'/tab-5'} element={<Tab5 />} />

      <Route
        key={key}
        path={'*'}
        element={<Navigate to={`${URL}/not_found`} />}
      />
    </Routes>
  );
};

export default BasicData;
