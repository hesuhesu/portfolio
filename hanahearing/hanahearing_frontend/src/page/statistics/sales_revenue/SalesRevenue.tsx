import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import React from 'react';
import Tab1 from './tab1/Tab1';
import Tab3 from './tab3/Tab3';
import Tab1DetailCol from './tab1_detail_col/Tab1DetailCol';
import Tab1DetailRow from './tab1_detail_row/Tab1DetailRow';
import Tab2_1 from './tab2_1/Tab2_1';
import Tab2_2 from './tab2_2/Tab2_2';

const SalesRevenue: React.FC = () => {
  const URL = process.env.REACT_APP_URL_PATH ?? '';
  const { key } = useLocation();

  return (
    <Routes>
      {/** */}
      <Route key={key} path={'/tab1'} element={<Tab1 />} />
      <Route key={key} path={'/tab1/detail/col'} element={<Tab1DetailCol />} />
      <Route key={key} path={'/tab1/detail/row'} element={<Tab1DetailRow />} />
      <Route key={key} path={'/tab2_1'} element={<Tab2_1 />} />
      <Route key={key} path={'/tab2_2'} element={<Tab2_2 />} />
      <Route key={key} path={'/tab3'} element={<Tab3 />} />

      <Route
        key={key}
        path={'*'}
        element={<Navigate to={`${URL}/not_found`} />}
      />
    </Routes>
  );
};

export default SalesRevenue;
