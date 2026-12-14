import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import React from 'react';
import SalesList from './list/SalesList';
import SalesDetail from './detail/SalesDetail';

const Sales: React.FC = () => {
  const URL = process.env.REACT_APP_URL_PATH ?? '';
  const { key } = useLocation();

  return (
    <Routes>
      {/* 판매 관리 */}
      <Route key={key} path={'/management'} element={<SalesList />} />

      {/* 판매 상세 */}
      <Route key={key} path={'/management/:id'} element={<SalesDetail />} />

      <Route
        key={key}
        path={'*'}
        element={<Navigate to={`${URL}/not_found`} />}
      />
    </Routes>
  );
};

export default Sales;
