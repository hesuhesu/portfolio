import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Management from './management/Management';
import ManagementDetail from './management_detail/ManagementDetail';
import Search from './search/Search';
import DetailSearch from './detail_search/DetailSearch';

import React from 'react';

const MobileOrder: React.FC = () => {
  const URL = process.env.REACT_APP_URL_PATH ?? '';
  const { key } = useLocation();

  return (
    <Routes>
      {/* 주문관리 * */}
      <Route key={key} path={'/management'} element={<Management />} />
      {/* 주문관리 상세 * */}
      <Route
        key={key}
        path={'/management/detail/:franchiseId/:id'}
        element={<ManagementDetail />}
      />

      {/* 주문조회 * */}
      <Route key={key} path={'/search'} element={<Search />} />
      {/* 주문상세조회 * */}
      <Route
        key={key}
        path={'/detail/search/:franchiseId/:id'}
        element={<DetailSearch />}
      />
      <Route
        key={key}
        path={'*'}
        element={<Navigate to={`${URL}/not_found`} />}
      />
    </Routes>
  );
};

export default MobileOrder;
