import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import React from 'react';
import Tab1 from './tab1/Tab1';
import Tab1DetailCol from './tab1_detail_col/Tab1DetailCol';
import Tab1DetailRow from './tab1_detail_row/Tab1DetailRow';

const SalesRevenue: React.FC = () => {
  const URL = process.env.REACT_APP_URL_PATH ?? '';
  const { key } = useLocation();

  return (
    <Routes>
      {/** */}
      <Route key={key} path={'/tab1'} element={<Tab1 />} />
      <Route key={key} path={'/tab1/detail/col'} element={<Tab1DetailCol />} />
      <Route key={key} path={'/tab1/detail/row'} element={<Tab1DetailRow />} />

      <Route
        key={key}
        path={'*'}
        element={<Navigate to={`${URL}/not_found`} />}
      />
    </Routes>
  );
};

export default SalesRevenue;
