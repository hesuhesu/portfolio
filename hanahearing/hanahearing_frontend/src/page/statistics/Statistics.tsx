import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import React from 'react';
import SalesRevenue from './sales_revenue/SalesRevenue';
import Customer from './customer/Customer';
import NewStatistics from './new_statistics/NewStatistics';

const Statistics: React.FC = () => {
  const URL = process.env.REACT_APP_URL_PATH ?? '';
  const { key } = useLocation();

  return (
    <Routes>
      {/** 매출입 통계 (본부) */}
      <Route key={key} path={'/sales_revenue/*'} element={<SalesRevenue />} />

      {/** 고객 통계 (본부) */}
      <Route key={key} path={'/customer/*'} element={<Customer />} />
      <Route key={key} path={'/new-statistics/*'} element={<NewStatistics />} />

      <Route
        key={key}
        path={'*'}
        element={<Navigate to={`${URL}/not_found`} />}
      />
    </Routes>
  );
};

export default Statistics;
