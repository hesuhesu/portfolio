import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import React from 'react';
import Tab1 from './tab1/Tab1';
import Tab2_1 from './tab2_1/Tab2_1';
import Tab2_2 from './tab2_2/Tab2_2';

const Customer: React.FC = () => {
  const URL = process.env.REACT_APP_URL_PATH ?? '';
  const { key } = useLocation();

  return (
    <Routes>
      {/** */}
      <Route key={key} path={'/tab1'} element={<Tab1 />} />
      <Route key={key} path={'/tab2_1'} element={<Tab2_1 />} />
      <Route key={key} path={'/tab2_2'} element={<Tab2_2 />} />

      <Route
        key={key}
        path={'*'}
        element={<Navigate to={`${URL}/not_found`} />}
      />
    </Routes>
  );
};

export default Customer;
