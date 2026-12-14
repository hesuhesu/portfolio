import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import React from 'react';
import Tab1 from './tab1/UsageStatusTab1';
import Tab2 from './tab2/UsageStatusTab2';
import Tab3 from './tab3/UsageStatusTab3';
import Tab4 from './tab4/UsageStatusTab4';
import Tab5 from './tab5/UsageStatusTab5';
const UsageStatus: React.FC = () => {
  const URL = import.meta.env.VITE_URL_PATH ?? '';
  const { key } = useLocation();

  return (
    <Routes>
      {/** 다빈도 이용학생 현황  */}
      <Route key={key} path={'/tab-1'} element={<Tab1 />} />

      {/** 보건실 이용현황 */}
      <Route key={key} path={'/tab-2'} element={<Tab2 />} />

      {/** 학생 병원이송 현황 */}
      <Route key={key} path={'/tab-3'} element={<Tab3 />} />

      {/** 학생 건강상담 현황 */}
      <Route key={key} path={'/tab-4'} element={<Tab4 />} />

      {/** 교직원 보건실 이용현황 */}
      <Route key={key} path={'/tab-5'} element={<Tab5 />} />

      <Route
        key={key}
        path={'*'}
        element={<Navigate to={`${URL}/not_found`} />}
      />
    </Routes>
  );
};

export default UsageStatus;
