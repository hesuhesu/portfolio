import React from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Tab1 from './tab1/Tab1';
import Tab2 from './tab2/Tab2';
import Tab3 from './tab3/Tab3';
import Tab4 from './tab4/Tab4';
import Tab5 from './tab5/Tab5';
import Tab6 from './tab6/Tab6';

const Statistics: React.FC = () => {
  const URL = process.env.REACT_APP_URL_PATH ?? '';
  const { key } = useLocation();

  return (
    <Routes>
      {/** 직영데이터 입력  */}
      <Route key={key} path={'/tab1'} element={<Tab1 />} />

      {/** 직영 비용구조분석  */}
      <Route key={key} path={'/tab2'} element={<Tab2 />} />

      {/** 직영 광고분석  */}
      <Route key={key} path={'/tab3'} element={<Tab3 />} />

      {/** 가맹점 모니터링  */}
      <Route key={key} path={'/tab4'} element={<Tab4 />} />

      {/** 직영점비교  */}
      <Route key={key} path={'/tab5'} element={<Tab5 />} />

      {/** 손익분석  */}
      <Route key={key} path={'/tab6'} element={<Tab6 />} />

      <Route
        key={key}
        path={'*'}
        element={<Navigate to={`${URL}/not_found`} />}
      />
    </Routes>
  );
};

export default Statistics;
